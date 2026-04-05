// 🧠 Check session
const s = localStorage.getItem('fs_session');
if (!s) window.location = 'login.html';
const session = JSON.parse(s);
document.getElementById('userMsg').textContent =
  'Hello, ' + session.name + '! Manage your personal expenses below.';

// 📦 Load data
let allData = JSON.parse(localStorage.getItem('fs_personalData')) || {};
let userData = allData[session.email] || { budget: 0, expenses: [] };

// 🧾 DOM references
const budgetInput = document.getElementById('budgetInput');
const saveBudgetBtn = document.getElementById('saveBudgetBtn');
const addExpBtn = document.getElementById('addExpBtn');
const expList = document.getElementById('expList');

// 💰 Save or update budget
saveBudgetBtn.addEventListener('click', () => {
  const value = parseFloat(budgetInput.value);
  if (isNaN(value) || value <= 0) {
    alert('Please enter a valid budget amount.');
    return;
  }
  userData.budget = value;
  saveData();
  updateOverview();
  alert('Budget saved!');
  budgetInput.value = '';
});

// ➕ Add expense
addExpBtn.addEventListener('click', () => {
  const title = document.getElementById('expTitle').value.trim();
  const amount = parseFloat(document.getElementById('expAmount').value);
  const date = document.getElementById('expDate').value;
  const category = document.getElementById('expCategory').value.trim() || 'Other';

  if (!title || isNaN(amount) || !date) {
    alert('Please fill all fields correctly.');
    return;
  }

  const exp = { title, amount, date, category };
  userData.expenses.push(exp);
  saveData();

  document.getElementById('expTitle').value = '';
  document.getElementById('expAmount').value = '';
  document.getElementById('expDate').value = '';
  document.getElementById('expCategory').value = '';

  updateOverview();
  renderExpenses();
});

// 💾 Save data
function saveData() {
  allData[session.email] = userData;
  localStorage.setItem('fs_personalData', JSON.stringify(allData));
}

// 📊 Update summary
function updateOverview() {
  const totalSpent = userData.expenses.reduce((sum, e) => sum + e.amount, 0);
  const budget = userData.budget || 0;
  const remaining = budget - totalSpent;

  document.getElementById('spentValue').textContent = '₹ ' + totalSpent;
  document.getElementById('budgetValue').textContent = '₹ ' + budget;
  document.getElementById('remainingValue').textContent = '₹ ' + (remaining >= 0 ? remaining : 0);

  const alertBox = document.getElementById('budgetAlert');
  alertBox.style.display = (budget > 0 && totalSpent > budget) ? 'block' : 'none';
}

// 🧾 Render recent expenses
function renderExpenses() {
  if (userData.expenses.length === 0) {
    expList.innerHTML = 'No expenses yet.';
    return;
  }

  const recent = [...userData.expenses].slice(-5).reverse();
  expList.innerHTML = recent.map(e => `
    <div class="subcard">
      <strong>${e.title}</strong> – ₹${e.amount}<br>
      <small>${e.date} | ${e.category}</small>
    </div>
  `).join('');
}

// 🔁 Initialize page
updateOverview();
renderExpenses();
