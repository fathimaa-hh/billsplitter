// 🧠 Session check
const s = localStorage.getItem('fs_session');
if (!s) {
  window.location = 'login.html';
}
const session = JSON.parse(s);
document.getElementById('userMsg').textContent = 
  'Hello, ' + session.name + '! Add your expenses below.';

// 📦 Load stored groups
let groups = JSON.parse(localStorage.getItem('fs_groups')) || [];
let bills = JSON.parse(localStorage.getItem('fs_bills')) || [];

// Populate group dropdown
const groupSelect = document.getElementById('groupSelect');
if (groups.length === 0) {
  groupSelect.innerHTML = '<option value="">Personal Expense</option>';
} else {
  groupSelect.innerHTML = `
    <option value="">Personal Expense</option>
    ${groups.map(g => `<option value="${g.name}">${g.name}</option>`).join('')}
  `;
}

// Show/hide custom split
const splitType = document.getElementById('splitType');
const customSplitBox = document.getElementById('customSplitBox');
splitType.addEventListener('change', () => {
  customSplitBox.style.display = splitType.value === 'custom' ? 'block' : 'none';
});

// Add Bill handler
document.getElementById('addBillBtn').addEventListener('click', () => {
  const title = document.getElementById('billTitle').value.trim();
  const amount = parseFloat(document.getElementById('billAmount').value);
  const date = document.getElementById('billDate').value;
  const category = document.getElementById('billCategory').value.trim();
  const group = groupSelect.value;
  const split = splitType.value;

  if (!title || !amount || !date || !category) {
    alert('Please fill all fields.');
    return;
  }

  let splitDetails = {};
  if (split === 'custom') {
    const lines = customSplitBox.value.split('\n').filter(Boolean);
    for (const line of lines) {
      const [email, amt] = line.split(':').map(x => x.trim());
      if (email && amt) splitDetails[email] = parseFloat(amt);
    }
  }

  const bill = {
    title, amount, date, category, group,
    splitType: split,
    customSplit: splitDetails,
    createdBy: session.email,
    createdAt: new Date().toISOString()
  };

  bills.push(bill);
  localStorage.setItem('fs_bills', JSON.stringify(bills));

  alert('Bill added successfully!');
  renderBills();

  document.getElementById('billTitle').value = '';
  document.getElementById('billAmount').value = '';
  document.getElementById('billDate').value = '';
  document.getElementById('billCategory').value = '';
  customSplitBox.value = '';
});

// Render bill list
function renderBills() {
  const billList = document.getElementById('billList');
  if (bills.length === 0) {
    billList.innerHTML = 'No bills added yet.';
    return;
  }

  const recent = [...bills].slice(-5).reverse(); // show last 5
  billList.innerHTML = recent.map(b => `
    <div class="subcard">
      <strong>${b.title}</strong> – ₹${b.amount}<br>
      <small>${b.date} | ${b.category} | ${b.group || 'Personal'}</small><br>
      <small>Split: ${b.splitType}</small>
    </div>
  `).join('');
}

renderBills();
