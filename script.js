const servingCount = document.querySelector('#serving-count');
const amountLabels = document.querySelectorAll('[data-amount]');
let servings = 4;

function formatAmount(value) {
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(1).replace(/\.0$/, '');
}

function updateServings(nextServings) {
  servings = Math.min(12, Math.max(1, nextServings));
  servingCount.textContent = servings;
  amountLabels.forEach((label) => {
    const baseAmount = Number(label.dataset.amount);
    label.textContent = formatAmount(baseAmount * servings / 4);
  });
}

document.querySelector('#minus').addEventListener('click', () => updateServings(servings - 1));
document.querySelector('#plus').addEventListener('click', () => updateServings(servings + 1));
