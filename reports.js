// reports.js

// 🧾 Session Check
const s = localStorage.getItem('fs_session');
if (!s) {
  window.location = 'login.html';
} else {
  const session = JSON.parse(s);
  document.getElementById('welcomeMsg').textContent =
    `Hello, ${session.name}! Here's your spending overview.`;
}

// 🔢 Dummy data (simulate from DB/localStorage)
const expenses = [
  { date: '2025-10-01', category: 'Food', title: 'Lunch', amount: 250 },
  { date: '2025-10-02', category: 'Travel', title: 'Taxi', amount: 300 },
  { date: '2025-10-05', category: 'Rent', title: 'October Rent', amount: 7000 },
  { date: '2025-10-07', category: 'Shopping', title: 'Groceries', amount: 1200 },
  { date: '2025-10-12', category: 'Utilities', title: 'Electricity Bill', amount: 1100 },
  { date: '2025-10-15', category: 'Food', title: 'Dinner', amount: 400 }
];

// 🧮 Compute category totals
const categoryTotals = {};
expenses.forEach(e => {
  categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
});

// 📅 Compute spending trend per date
const trendData = {};
expenses.forEach(e => {
  trendData[e.date] = (trendData[e.date] || 0) + e.amount;
});

// 🎨 Pie Chart (Category Breakdown)
const ctx1 = document.getElementById('categoryChart').getContext('2d');
new Chart(ctx1, {
  type: 'pie',
  data: {
    labels: Object.keys(categoryTotals),
    datasets: [{
      data: Object.values(categoryTotals),
      backgroundColor: [
        '#4e73df', '#1cc88a', '#36b9cc', '#f6c23e', '#e74a3b', '#858796'
      ]
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { position: 'bottom' } }
  }
});

// 📈 Line Chart (Spending Trend)
const ctx2 = document.getElementById('trendChart').getContext('2d');
new Chart(ctx2, {
  type: 'line',
  data: {
    labels: Object.keys(trendData),
    datasets: [{
      label: 'Amount Spent (₹)',
      data: Object.values(trendData),
      borderColor: '#4e73df',
      tension: 0.3,
      fill: true,
      backgroundColor: 'rgba(78,115,223,0.1)'
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: { beginAtZero: true }
    }
  }
});

// 🧾 Populate Expense Table
const tableBody = document.querySelector('#expenseTable tbody');
expenses.forEach(e => {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${e.date}</td>
    <td>${e.category}</td>
    <td>${e.title}</td>
    <td>${e.amount}</td>
  `;
  tableBody.appendChild(row);
});

// 🚪 Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem('fs_session');
  window.location = 'login.html';
});
