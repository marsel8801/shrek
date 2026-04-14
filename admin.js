const URL = document.getElementById('url');
const NAME = document.getElementById('name');
const PRICE = document.getElementById('price');
const BTN = document.getElementById('btn');

const RESULT = document.getElementById('result');
const MAIN_CARDS = document.querySelector('.main-cards');
let PRODUCT = JSON.parse(localStorage.getItem('product')) || [];

BTN.addEventListener('click', () => {
  ADD_DATA();
  RENDER_PRODUCT(PRODUCT);
});

function ADD_DATA() {
  if (
    URL.value.trim() === '' ||
    NAME.value.trim() === '' ||
    PRICE.value.trim() === ''
  ) {
    RESULT.textContent = 'Один из полей не заполнен';
    return;
  }

  const newProduct = {
    id: Math.floor(Math.random() * 1000),
    image: URL.value,
    name: NAME.value,
    price: PRICE.value,
  };
  PRODUCT.push(newProduct);
  localStorage.setItem('product', JSON.stringify(PRODUCT));

  URL.value = '';
  NAME.value = '';
  PRICE.value = '';
  RESULT.textContent = '';
}