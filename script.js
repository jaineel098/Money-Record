document.addEventListener('DOMContentLoaded', () => {
  const recordForm = document.getElementById('recordForm');
  const recordsTableBody = document.querySelector('#recordsTable tbody');
  const totalIncomeEl = document.getElementById('totalIncome');
  const totalExpenseEl = document.getElementById('totalExpense');
  const balanceEl = document.getElementById('balance');

  let records = JSON.parse(localStorage.getItem('records')) || [];

  function renderRecords() {
    recordsTableBody.innerHTML = '';
    let income = 0, expense = 0;

    records.forEach((r, index) => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${r.type === 'income' ? '💵' : '💳'} ${r.type}</td>
        <td>${r.description}</td>
        <td>₹${r.amount.toFixed(2)}</td>
        <td><button class="delete-btn" onclick="deleteRecord(${index})">🗑️</button></td>
      `;
      recordsTableBody.appendChild(row);

      if (r.type === 'income') income += r.amount;
      else expense += r.amount;
    });

    totalIncomeEl.textContent = income.toFixed(2);
    totalExpenseEl.textContent = expense.toFixed(2);
    balanceEl.textContent = (income - expense).toFixed(2);

    localStorage.setItem('records', JSON.stringify(records));
  }

  recordForm.addEventListener('submit', e => {
    e.preventDefault();
    const type = document.getElementById('type').value;
    const description = document.getElementById('description').value.trim();
    const amount = parseFloat(document.getElementById('amount').value);

    if (!description || isNaN(amount)) return;
    records.push({ type, description, amount });
    recordForm.reset();
    renderRecords();
  });

  window.deleteRecord = function(index) {
    records.splice(index, 1);
    renderRecords();
  }

  renderRecords();
});
