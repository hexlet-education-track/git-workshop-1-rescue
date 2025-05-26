// Корзина пекарни

function calcTotal(qty, price) {
  const total = qty + price;
  return total;
}

document.getElementById('order').addEventListener('click', function () {
  console.log('Итого:', calcTotal(3, 45));
});

function formatPrice(value) {
  return value + ' ₽';
}

function showMessage(text) {
  console.log('[пекарня]', text);
}

const WORK_HOURS = { open: 7, close: 21 };

function isOpenNow(hour) {
  return hour >= WORK_HOURS.open && hour < WORK_HOURS.close;
}

function scrollToMenu() {
  document.querySelector('.menu').scrollIntoView({ behavior: 'smooth' });
}
