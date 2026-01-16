document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('converter-form');
  const amountInput = document.getElementById('amount-input');
  const fromUnit = document.getElementById('from-unit');
  const toUnit = document.getElementById('to-unit');
  const resultBox = document.getElementById('converter-result');

  const toGrams = {
    grams: v => v,
    ounces: v => v * 28.35,      
    cups:  v => v * 240          
  };

  const fromGrams = {
    grams: v => v,
    ounces: v => v / 28.35,
    cups:  v => v / 240
  };

  form.addEventListener('submit', () => {
    const amount = parseFloat(amountInput.value);

    if (isNaN(amount) || amount < 0) {
      resultBox.textContent = 'Please enter a valid amount.';
      return;
    }

    const from = fromUnit.value;
    const to = toUnit.value;

    if (from === to) {
      resultBox.textContent = `${amount} ${to}`;
      return;
    }

    const inGrams = toGrams[from](amount);
    const converted = fromGrams[to](inGrams);

    const rounded = Math.round(converted * 100) / 100;

    resultBox.textContent = `${amount} ${from} = ${rounded} ${to}`;
  });
});
