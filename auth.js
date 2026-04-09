// ================= AUTH CORE =================
const Auth = {
  USERS_KEY: 'nutricore_users',
  SESSION_KEY: 'nutricore_session',

  getUsers() {
    return JSON.parse(localStorage.getItem(this.USERS_KEY) || '[]');
  },

  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  },

  signup(name, email, password) {
    const users = this.getUsers();

    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Email already registered.' };
    }

    users.push({ name, email, password });
    this.saveUsers(users);
    this.setSession({ name, email });

    return { success: true };
  },

  login(email, password) {
    const users = this.getUsers();

    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      return { success: false, message: 'Invalid email or password.' };
    }

    this.setSession({ name: user.name, email: user.email });

    return { success: true };
  },

  setSession(user) {
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
  },

  getSession() {
    return JSON.parse(localStorage.getItem(this.SESSION_KEY) || 'null');
  },

  logout() {
    localStorage.removeItem(this.SESSION_KEY);
    window.location.href = 'index.html';
  },

  requireAuth() {
    if (!this.getSession()) {
      window.location.href = 'index.html';
    }
  },

  redirectIfLoggedIn() {
    if (this.getSession()) {
      window.location.href = 'dashboard.html';
    }
  }
};



// ================= GLOBAL FUNCTIONS (FOR YOUR HTML) =================

// LOGIN (used by onclick)
function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  const result = Auth.login(email, password);

  if (!result.success) {
    alert(result.message);
    return;
  }

  window.location.href = 'dashboard.html';
}


// SIGNUP (used by onclick)
function handleSignup() {
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;

  if (!name || !email || !password) {
    alert("Please fill all fields");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  const result = Auth.signup(name, email, password);

  if (!result.success) {
    alert(result.message);
    return;
  }

  window.location.href = 'form.html';
}