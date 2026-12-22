/* =========================================================
   common.js - shared helpers used by every page
   ========================================================= */

/* ---------- SVG icons (drawn inline, no external library) ---------- */
const ICONS = {
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>',
  presentation: '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
  flask: '<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.6a1 1 0 0 0 .9 1.4h12.8a1 1 0 0 0 .9-1.4l-5.1-10.2a2 2 0 0 1-.2-.9V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
  armchair: '<path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H7v-2a2 2 0 0 0-4 0z"/><path d="M5 18v2"/><path d="M19 18v2"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
  xcircle: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  idcard: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="12" r="2.5"/><path d="M14 10h4"/><path d="M14 14h4"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  list: '<path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M3 6h.01"/><path d="M3 12h.01"/><path d="M3 18h.01"/>',
  chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
  trend: '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M10.7 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.2 3.2"/><path d="M6.6 6.6C3.6 8.6 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="m2 2 20 20"/>'
};
const icon = (name, size = 18) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

// replace every <i data-icon="..."> in the HTML with its svg
document.querySelectorAll('[data-icon]').forEach(el => (el.innerHTML = icon(el.dataset.icon, el.dataset.size)));

/* ---------- App constants (same lists as server.js) ---------- */
const CATEGORIES = { Classroom: 'presentation', Laboratory: 'flask', Furniture: 'armchair', Electricity: 'zap', Internet: 'wifi', Other: 'grid' };
const STATUS = {
  'Pending':     { cls: 'pending',  icon: 'clock' },
  'In Progress': { cls: 'progress', icon: 'wrench' },
  'Resolved':    { cls: 'resolved', icon: 'check' },
  'Rejected':    { cls: 'rejected', icon: 'xcircle' }
};

/* ---------- Small helpers ---------- */
const $ = id => document.getElementById(id);
const esc = text => String(text ?? '').replace(/[&<>"']/g, ch => `&#${ch.charCodeAt(0)};`);
const formData = form => Object.fromEntries(new FormData(form));
const countBy = (list, key, value) => list.filter(item => item[key] === value).length;
const fmtDate = d => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const fmtTime = d => new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
const initials = name => name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

const pill = status => `<span class="pill ${STATUS[status].cls}">${icon(STATUS[status].icon, 14)}${status}</span>`;
const prio = level => `<span class="prio ${level.toLowerCase()}">${level}</span>`;
const catIcon = (cat, size = 19) => `<span class="cat ${cat.toLowerCase()}">${icon(CATEGORIES[cat], size)}</span>`;

/* ---------- Session & API ---------- */
const session = JSON.parse(localStorage.getItem('cc_session'));

async function api(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: session?.token || '' },
    body: body && JSON.stringify(body)
  }).catch(() => { throw new Error('Cannot reach the server. Please make sure it is running.'); });
  const data = await res.json();
  if (res.status === 401 && session) logout(); // account no longer exists
  if (!res.ok) throw new Error(data.error);
  return data;
}

function requireRole(role) {
  if (session?.user.role === role) return;
  location.replace('index.html');
  throw new Error('Not allowed on this page'); // stop running the rest of the page script
}

// sign out = the browser forgets the login token (until then the user stays signed in)
function logout() {
  localStorage.removeItem('cc_session');
  location.replace('index.html');
}

// every form uses this: no page reload, button locked while saving, errors shown as a toast
function onSubmit(form, action) {
  form.onsubmit = async e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    btn.disabled = true;
    try { await action(formData(form)); }
    catch (err) { toast(err.message, 'error'); }
    btn.disabled = false;
  };
}

/* ---------- UI helpers ---------- */
function toast(message, type = 'success') {
  const box = $('toasts') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'toasts' }));
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = icon({ error: 'alert', info: 'info' }[type] || 'check', 19) + `<span>${esc(message)}</span>`;
  box.appendChild(el);
  setTimeout(() => el.classList.add('hide'), 3200);
  setTimeout(() => el.remove(), 3600);
}

const show = id => $(id).classList.add('open');
const hide = id => $(id).classList.remove('open');
// click on the dark background or press Esc to close a modal/drawer
document.querySelectorAll('.overlay').forEach(o => o.addEventListener('mousedown', e => e.target === o && hide(o.id)));
document.addEventListener('keydown', e => e.key === 'Escape' && document.querySelectorAll('.overlay.open').forEach(o => hide(o.id)));

function renderUser() {
  const u = session.user;
  $('user').innerHTML = `
    <span class="avatar">${initials(u.name)}</span>
    <div><b>${esc(u.name)}</b><small>${u.role === 'admin' ? 'Administrator' : esc(u.regNo)}</small></div>
    <button class="icon-btn" title="Sign out" onclick="logout()">${icon('logout')}</button>`;
}

// stat tiles; with onPick they become buttons that filter the list (key = status)
function renderStats(target, tiles, onPick, active) {
  const tag = onPick ? 'button' : 'div';
  $(target).innerHTML = tiles.map(([label, value, ico, tone, key]) => `
    <${tag} class="stat ${onPick && key === active ? 'active' : ''}" data-key="${key}">
      <span class="stat-ico ${tone}">${icon(ico, 22)}</span><div><p>${label}</p><b>${value}</b></div>
    </${tag}>`).join('');
  if (onPick) $(target).querySelectorAll('.stat').forEach(t => (t.onclick = () => onPick(t.dataset.key)));
}

const emptyState = (title, text, button = '') =>
  `<div class="empty">${catIcon('Other', 26)}<b>${title}</b><span>${text}</span>${button}</div>`;

// full complaint details shown inside the side drawer (both roles)
function openDetails(c, extraHTML = '') {
  const isAdmin = session.user.role === 'admin';
  $('drawerBody').innerHTML = `
    <div class="drawer-head">
      ${catIcon(c.category, 20)}
      <div><small>#${c.id} · ${c.category}</small><h3>${esc(c.title)}</h3></div>
      <button class="icon-btn" onclick="hide('drawer')">${icon('x')}</button>
    </div>
    <div class="drawer-body">
      <div class="facts">
        <div><small>Status</small>${pill(c.status)}</div>
        <div><small>Priority</small>${prio(c.priority)}</div>
        <div><small>Location</small><b>${esc(c.location)}</b></div>
        <div><small>Submitted on</small><b>${fmtDate(c.createdAt)}</b></div>
        ${isAdmin ? `<div><small>Student</small><b>${esc(c.studentName)}</b></div><div><small>Reg. No</small><b>${esc(c.regNo)}</b></div>` : ''}
      </div>
      <h5>Description</h5>
      <p class="desc">${esc(c.description)}</p>
      ${!isAdmin && c.remark ? `<div class="remark">${icon('message')}<div><small>Response from maintenance</small>${esc(c.remark)}</div></div>` : ''}
      ${extraHTML}
      <h5>Activity</h5>
      <ol class="timeline">
        ${c.history.map((h, i) => `
          <li class="${STATUS[h.status].cls}">
            <b>${i === 0 ? 'Complaint submitted' : 'Marked as ' + h.status}</b>
            <span>by ${esc(h.by)} · ${fmtTime(h.at)}</span>
            ${h.remark && i > 0 ? `<p>${esc(h.remark)}</p>` : ''}
          </li>`).reverse().join('')}
      </ol>
    </div>`;
  show('drawer');
}
