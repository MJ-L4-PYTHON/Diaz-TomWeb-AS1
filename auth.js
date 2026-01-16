async function updateLoginUI() {
  const statusEl = document.getElementById('login-status');
  const inputEl = document.getElementById('login-username');
  const loginBtn = document.getElementById('login-btn');
  const logoutBtn = document.getElementById('logout-btn');

  if (!statusEl || !inputEl || !loginBtn || !logoutBtn) return;

  try {
    const res = await fetch('/whoami');
    const data = await res.json();
    const username = data.username || 'guest';

    if (username === 'guest') {
      statusEl.textContent = 'Guest';
      inputEl.classList.remove('hidden');
      loginBtn.classList.remove('hidden');
      logoutBtn.classList.add('hidden');
    } else {
      statusEl.textContent = username;
      inputEl.classList.add('hidden');
      loginBtn.classList.add('hidden');
      logoutBtn.classList.remove('hidden');
    }
  } catch (err) {
    console.error('Error checking session:', err);
  }
}

async function login() {
  const inputEl = document.getElementById('login-username');
  if (!inputEl) return;

  const username = inputEl.value.trim();
  if (!username) {
    alert('Please enter a username.');
    return;
  }

  try {
    const res = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username })
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || 'Login failed.');
      return;
    }

    inputEl.value = '';
    await updateLoginUI();
  } catch (err) {
    alert('Network error during login.');
  }
}

async function logout() {
  try {
    const res = await fetch('/logout', { method: 'POST' });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || 'Logout failed.');
      return;
    }
    await updateLoginUI();
  } catch (err) {
    alert('Network error during logout.');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('login-btn');
  const logoutBtn = document.getElementById('logout-btn');

  if (loginBtn) {
    loginBtn.addEventListener('click', login);
  }
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }

  updateLoginUI();
});
