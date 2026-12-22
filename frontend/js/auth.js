/* auth.js - sign in & create account (index.html) */

// already signed in? go straight to the dashboard
if (session) location.replace(session.user.role === 'admin' ? 'admin.html' : 'student.html');

const loginForm = $('loginForm');
const registerForm = $('registerForm');

function showTab(tab) {
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  loginForm.hidden = tab !== 'login';
  registerForm.hidden = tab !== 'register';
  $('formTitle').textContent = tab === 'login' ? 'Welcome back' : 'Create your account';
  $('formSub').textContent = tab === 'login' ? 'Sign in to submit and track your complaints.' : 'Students can register with their university details.';
  (tab === 'login' ? loginForm : registerForm).querySelector('input').focus();
}
document.querySelectorAll('#tabs button').forEach(b => (b.onclick = () => showTab(b.dataset.tab)));

// eye button inside password fields: show / hide the password
document.querySelectorAll('.eye').forEach(btn => (btn.onclick = () => {
  const input = btn.previousElementSibling;
  const hidden = input.type === 'password';
  input.type = hidden ? 'text' : 'password';
  btn.innerHTML = icon(hidden ? 'eyeOff' : 'eye');
  btn.title = hidden ? 'Hide password' : 'Show password';
}));

onSubmit(loginForm, async data => {
  const res = await api('/api/login', 'POST', data);
  localStorage.setItem('cc_session', JSON.stringify(res));
  location.href = res.user.role === 'admin' ? 'admin.html' : 'student.html';
});

onSubmit(registerForm, async data => {
  const res = await api('/api/register', 'POST', data);
  toast(res.message);
  registerForm.reset();
  showTab('login');
  loginForm.email.value = data.email;
  loginForm.password.focus();
});
