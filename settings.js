// settings.js

// ✅ Session check
const s = localStorage.getItem('fs_session');
if (!s) {
  window.location = 'login.html';
} else {
  const session = JSON.parse(s);
  document.getElementById('welcomeMsg').textContent =
    `Hello, ${session.name}! You can update your profile below.`;

  // Load current user data into form
  document.getElementById('name').value = session.name;
  document.getElementById('email').value = session.email;
  document.getElementById('budget').value = session.budget || 10000;
}

// ✅ Save changes
document.getElementById('settingsForm').addEventListener('submit', e => {
  e.preventDefault();

  const updated = {
    ...JSON.parse(localStorage.getItem('fs_session')),
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    budget: document.getElementById('budget').value,
  };

  // If password field filled, update
  const newPass = document.getElementById('password').value;
  if (newPass.trim() !== '') {
    updated.password = newPass;
  }

  // Update localStorage
  localStorage.setItem('fs_session', JSON.stringify(updated));

  alert('✅ Profile updated successfully!');
  window.location.reload();
});

// ✅ Load joined groups
const groupList = document.getElementById('groupList');
const groups = JSON.parse(localStorage.getItem('fs_groups')) || [];

if (groups.length === 0) {
  groupList.innerHTML = '<li>No groups joined yet.</li>';
} else {
  groups.forEach(g => {
    const li = document.createElement('li');
    li.textContent = `${g.name} (${g.members.length} members)`;
    groupList.appendChild(li);
  });
}

// ✅ Logout
document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem('fs_session');
  window.location = 'login.html';
});
