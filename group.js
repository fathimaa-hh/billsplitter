// 🧠 Session check
const s = localStorage.getItem('fs_session');
if (!s) {
  window.location = 'login.html';
} else {
  const session = JSON.parse(s);
  document.getElementById('userMsg').textContent =
    'Hello, ' + session.name + '! Manage your groups below.';
}

// 📦 Load existing groups
let groups = JSON.parse(localStorage.getItem('fs_groups')) || [];

function renderGroups() {
  const groupList = document.getElementById('groupList');
  if (groups.length === 0) {
    groupList.innerHTML = 'No groups created yet.';
    return;
  }

  groupList.innerHTML = groups.map(
    (g, i) => `
    <div class="subcard">
      <strong>${g.name}</strong><br>
      <small>Members: ${g.members.join(', ')}</small><br>
      <button class="btn-sm" onclick="deleteGroup(${i})">🗑 Delete</button>
    </div>`
  ).join('');
}

function deleteGroup(index) {
  if (confirm('Are you sure you want to delete this group?')) {
    groups.splice(index, 1);
    localStorage.setItem('fs_groups', JSON.stringify(groups));
    renderGroups();
  }
}

document.getElementById('createGroupBtn').addEventListener('click', () => {
  const name = document.getElementById('groupName').value.trim();
  const membersRaw = document.getElementById('groupMembers').value.trim();

  if (!name || !membersRaw) {
    alert('Please enter group name and members.');
    return;
  }

  const members = membersRaw.split(',').map(m => m.trim()).filter(Boolean);
  const newGroup = { name, members, createdBy: JSON.parse(s).email };
  groups.push(newGroup);
  localStorage.setItem('fs_groups', JSON.stringify(groups));

  document.getElementById('groupName').value = '';
  document.getElementById('groupMembers').value = '';
  renderGroups();
});

// Initial render
renderGroups();
