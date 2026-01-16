document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('scaler-form');
  const originalInput = document.getElementById('original-servings');
  const desiredInput = document.getElementById('desired-servings');
  const resultBox = document.getElementById('scaler-result');

  form.addEventListener('submit', () => {
    const original = parseFloat(originalInput.value);
    const desired = parseFloat(desiredInput.value);

    if (isNaN(original) || isNaN(desired) || original <= 0 || desired <= 0) {
      resultBox.textContent = 'Please enter valid serving numbers.';
      return;
    }

    const factor = desired / original;
    const roundedFactor = Math.round(factor * 100) / 100;

    if (roundedFactor === 1) {
      resultBox.textContent =
        'No scaling needed - use the recipe as is.';
      return;
    }

    resultBox.textContent =
      `Multiply every ingredient by ${roundedFactor} to make ${desired} servings (from ${original}).`;
  });
});
