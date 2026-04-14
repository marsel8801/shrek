const URL = document.getElementById('url');
const NAME = document.getElementById('name');
const PRICE = document.getElementById('price');
const BTN = document.getElementById('btn');

const RESULT = document.getElementById('result');
const MAIN_CARDS = document.querySelector('.main-cards');
let PRODUCT = JSON.parse(localStorage.getItem('product')) || [];

function RENDER_PRODUCT(data) {
  if (!Array.isArray(data)) {
    RESULT.textContent = 'В данном случай ваше продукты не в массиве';
    return;
  }

  MAIN_CARDS.innerHTML = '';

  data.forEach((product) => {
    const div = document.createElement('div');
    div.classList = 'card';
    div.innerHTML = `
    <img src=${product.image} alt=${product.name}>
    <h2>${product.name}</h2>
    <div class="card-btn">
    <p>${product.price}$</p>
    <button data-id=${product.id}>to order</button>
    </div>
    `;
    const btns = div.querySelector('button');
    btns.addEventListener('click', (e) => {
      const id = e.target.dataset.id;
      DELETE_ITEM(id);
    });
    MAIN_CARDS.appendChild(div);
  });
}

function DELETE_ITEM(id) {
  PRODUCT = PRODUCT.filter((p) => p.id !== Number(id));
  localStorage.setItem('product', JSON.stringify(PRODUCT));
  RENDER_PRODUCT(PRODUCT);
}

RENDER_PRODUCT(PRODUCT);