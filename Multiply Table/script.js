const form = document.getElementById('tableForm');
const numberInput = document.getElementById('numberInput');
const output = document.getElementById('output');

form.addEventListener('submit', event => {
  event.preventDefault();
  const value = Number(numberInput.value);

  if (!Number.isFinite(value) || value <= 0) {
    output.innerHTML = '<p>Please enter a positive number.</p>';
    return;
  }

  generateTable(value);
});

function generateTable(number) {
  const rows = [];
  for (let i = 1; i <= 10; i += 1) {
    rows.push(`
      <div class="table-row">
        <span class="result-label">${number} × ${i}</span>
        <span>${number * i}</span>
      </div>
    `);
  }

  output.innerHTML = `
    <h2>Table of ${number}</h2>
    ${rows.join('')}
  `;
}
