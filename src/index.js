import menuArray from './data.js';

// Const elements
const menu = document.getElementById('menu');
const order = document.getElementById('order');
const cart = document.getElementById('cart');
const modal = document.getElementById('modal');
const message = document.getElementById('message');

const orderButton = document.getElementById('order-button');
const submitButton = document.getElementById('submit-button');
const newOrderButton = document.getElementById('new-order-button');

// Global cart object
const foodCart = {
  cnt: 0,
  total: 0,
  items: {}
};


// Add event listener
menu.addEventListener('click', function (e) {
  if (e.target.classList.contains('cart-add')) {
    const itemId = parseInt(e.target.dataset.id);
    addToCart(itemId);
  }
});

cart.addEventListener('click', function (e) {
  console.log(e.target.classList)
  if (e.target.classList.contains('cart-remove')) {
    const itemId = parseInt(e.target.dataset.id);
    removeFromCart(itemId);
  }
});

orderButton.addEventListener('click', function (e) {
  modal.classList.remove('hidden');
  console.log('Order placed:', foodCart);
});

submitButton.addEventListener('click', function (e) {
  e.preventDefault();

  const nameElem = document.getElementById('name');
  const cardNumberElem = document.getElementById('card-number');
  const cardCVVElem = document.getElementById('card-cvv');

  if (!nameElem.checkValidity()) {
    nameElem.reportValidity();
    return;
  }

  if (!cardNumberElem.checkValidity()) {
    cardNumberElem.reportValidity();
    return;
  }

  if (!cardCVVElem.checkValidity()) {
    cardCVVElem.reportValidity();
    return;
  }

  const name = nameElem.value;
  const cardNumber = cardNumberElem.value;
  const cardCVV = cardCVVElem.value;

  // Submit payment details
  console.log('Payment details submitted:', { name, cardNumber, cardCVV });

  // Clear modal fields
  document.getElementById('name').value = '';
  document.getElementById('card-number').value = '';
  document.getElementById('card-cvv').value = '';

  modal.classList.add('hidden');
  order.classList.add('hidden');

  message.classList.remove('hidden');
  document.getElementById('message-name').textContent = name;
});

newOrderButton.addEventListener('click', function (e) {
  // Reset cart
  foodCart.cnt = 0;
  foodCart.total = 0;
  foodCart.items = {};
  cart.innerHTML = '';
  document.getElementById('total-price-value').textContent = '$0.00';

  populateCart(menuArray);

  message.classList.add('hidden');
});

function addToCart(id) {
  foodCart.items[id].quantity = (foodCart.items[id].quantity || 0) + 1;
  foodCart.cnt++;
  foodCart.total += foodCart.items[id].price;
  console.log(foodCart);
  renderOrder();
}

function removeFromCart(id) {
  foodCart.items[id].quantity = (foodCart.items[id].quantity || 0) - 1;
  foodCart.cnt--;
  foodCart.total -= foodCart.items[id].price;
  console.log(foodCart);
  renderOrder();
}

function renderOrder() {
  if (foodCart.cnt !== 0) {
    order.classList.remove('hidden');
    cart.innerHTML = ''; // Clear previous items
    for (const [id, { quantity, name, price }] of Object.entries(foodCart.items)) {
      if (quantity > 0) {
        const menuItem = document.createElement('div');
        menuItem.classList.add('cart-item');
        menuItem.innerHTML = `
          <span class="cart-item-name">${name} * ${quantity}</span>
          <button class="cart-remove" data-id="${id}">remove</button>
          <span class="price-value">$${(price * quantity).toFixed(2)}</span>
        `;

        cart.appendChild(menuItem);

        document.getElementById('total-price-value').textContent = `$${foodCart.total.toFixed(2)}`;
      }
    }

  } else {
    order.classList.add('hidden');
  }
}

function renderMenu(menuArray) {

  menuArray.forEach(item => {
    const menuItem = document.createElement('div');
    console.log(item);
    menuItem.classList.add('menu-item');
    menuItem.innerHTML = `
      <span class="emoji">${item.emoji}</span>
      <div class="item-description">
        <h3>${item.name}</h3>
        <p class="item-ingredients">${item.ingredients.join(', ')}</p>
        <p class="item-price">$${item.price}</p>
      </div>
      <button class="cart-add" data-id="${item.id}">+</button>
    `;
    menu.appendChild(menuItem);
  });

  console.log(foodCart);
}

function populateCart(menuArray) {
  menuArray.forEach(item => {
    foodCart.items[item.id] = {
      name: item.name,
      quantity: 0,
      price: item.price
    };
  });
}

function render() {
  renderMenu(menuArray);
  populateCart(menuArray);
}

render()