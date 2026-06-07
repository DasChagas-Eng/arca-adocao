/* ── Sessao ──────────────────────────────────────────────── */
function isLoggedIn() {
  return Boolean(localStorage.getItem(STORAGE_KEYS.user));
}

function getCurrentUser() {
  const stored = localStorage.getItem(STORAGE_KEYS.user);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    localStorage.removeItem(STORAGE_KEYS.user);
    return null;
  }
}

/* ── Base de usuarios ────────────────────────────────────── */
function getUsers() {
  const stored = localStorage.getItem(STORAGE_KEYS.users);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ── Cadastro ────────────────────────────────────────────── */
// Retorna { ok: true } ou { ok: false, field, message }
function registerUser({ name, email, password }) {
  name = String(name || "").trim();
  email = String(email || "").trim().toLowerCase();
  password = String(password || "");

  if (!name) {
    return { ok: false, field: "name", message: "Digite seu nome." };
  }
  if (!email || !isValidEmail(email)) {
    return { ok: false, field: "email", message: "Digite um e-mail válido." };
  }
  if (password.length < 4) {
    return { ok: false, field: "password", message: "A senha precisa ter ao menos 4 caracteres." };
  }

  const users = getUsers();
  if (users.some((u) => u.email === email)) {
    return { ok: false, field: "email", message: "Este e-mail já está cadastrado. Faça login." };
  }

  users.push({ name, email, password });
  saveUsers(users);
  setSession({ name, email });
  return { ok: true };
}

/* ── Login ───────────────────────────────────────────────── */
// Retorna { ok: true } ou { ok: false, field, message }
function login(email, password) {
  email = String(email || "").trim().toLowerCase();
  password = String(password || "");

  if (!email || !isValidEmail(email)) {
    return { ok: false, field: "email", message: "Digite um e-mail válido." };
  }
  if (!password) {
    return { ok: false, field: "password", message: "Digite sua senha." };
  }

  const users = getUsers();
  const user = users.find((u) => u.email === email);

  if (!user) {
    return { ok: false, field: "email", message: "E-mail não encontrado. Crie uma conta." };
  }
  if (user.password !== password) {
    return { ok: false, field: "password", message: "Senha incorreta. Tente novamente." };
  }

  setSession({ name: user.name, email: user.email });
  return { ok: true };
}

function setSession(user) {
  localStorage.setItem(
    STORAGE_KEYS.user,
    JSON.stringify({ name: user.name, email: user.email, loggedAt: Date.now() })
  );
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.user);
  window.location.href = "index.html";
}

/* ── Edição de perfil ────────────────────────────────────── */
function updateUser({ name, email }) {
  name  = String(name  || "").trim();
  email = String(email || "").trim().toLowerCase();

  if (!name)                    return { ok: false, field: "name",  message: "Digite seu nome." };
  if (!isValidEmail(email))     return { ok: false, field: "email", message: "Digite um e-mail válido." };

  const currentUser = getCurrentUser();
  if (!currentUser) return { ok: false, message: "Sessão expirada. Faça login novamente." };

  const users = getUsers();
  const idx   = users.findIndex(u => u.email === currentUser.email);

  // E-mail já usado por outra conta
  if (email !== currentUser.email && users.some(u => u.email === email)) {
    return { ok: false, field: "email", message: "Este e-mail já está em uso por outra conta." };
  }

  if (idx !== -1) {
    users[idx].name  = name;
    users[idx].email = email;
    saveUsers(users);
  }
  setSession({ name, email });
  return { ok: true };
}

/* ── Alterar senha ───────────────────────────────────────── */
function changePassword({ currentPassword, newPassword }) {
  currentPassword = String(currentPassword || "");
  newPassword     = String(newPassword || "");

  if (!currentPassword) return { ok: false, field: "current", message: "Digite sua senha atual." };
  if (newPassword.length < 4) return { ok: false, field: "new", message: "A nova senha precisa ter ao menos 4 caracteres." };

  const currentUser = getCurrentUser();
  if (!currentUser) return { ok: false, message: "Sessão expirada. Faça login novamente." };

  const users = getUsers();
  const idx = users.findIndex(u => u.email === currentUser.email);
  if (idx === -1) return { ok: false, message: "Usuário não encontrado." };

  if (users[idx].password !== currentPassword) {
    return { ok: false, field: "current", message: "Senha atual incorreta." };
  }

  users[idx].password = newPassword;
  saveUsers(users);
  return { ok: true };
}

/* ── Recuperar senha por e-mail ──────────────────────────── */
function resetPasswordByEmail(email) {
  email = String(email || "").trim().toLowerCase();
  if (!email || !isValidEmail(email)) {
    return { ok: false, message: "Digite um e-mail válido." };
  }

  const users = getUsers();
  const idx   = users.findIndex(u => u.email === email);
  if (idx === -1) {
    return { ok: false, message: "E-mail não encontrado. Verifique ou crie uma conta." };
  }

  const tempPassword = "arca" + Math.floor(1000 + Math.random() * 9000);
  users[idx].password = tempPassword;
  saveUsers(users);
  return { ok: true, tempPassword };
}

/* ── Protecao de rota ────────────────────────────────────── */
function requireLogin(redirectUrl) {
  if (isLoggedIn()) return true;

  const target =
    redirectUrl ||
    `${window.location.pathname.split("/").pop()}${window.location.search}`;
  localStorage.setItem(STORAGE_KEYS.pendingRedirect, target);
  window.location.href = "login.html";
  return false;
}
