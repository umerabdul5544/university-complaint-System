/* student.js - student dashboard: submit & track own complaints */
requireRole('student');
renderUser();
$('hello').textContent = `Hello, ${session.user.name.split(' ')[0]} 👋`;

let complaints = [];
let filter = 'All';
const form = $('complaintForm');

// category tiles inside the "New complaint" form
$('catPicker').innerHTML = Object.keys(CATEGORIES).map((cat, i) => `
  <label class="cat-opt"><input type="radio" name="category" value="${cat}" ${i === 0 ? 'checked' : ''}><span>${catIcon(cat, 17)}${cat}</span></label>`).join('');

async function load() {
  try {
    complaints = await api('/api/complaints');
    renderList();
  } catch (err) {
    toast(err.message, 'error');
  }
}

const count = status => (status === 'All' ? complaints.length : countBy(complaints, 'status', status));
const setFilter = status => { filter = status; renderList(); };
const clearFilters = () => { $('search').value = ''; setFilter('All'); };

function newComplaint() {
  show('modal');
  setTimeout(() => form.querySelector('[name=title]').focus(), 100); // wait until the modal is visible
}

function renderList() {
  // stat tiles and chips both filter the list by status
  renderStats('stats', [
    ['Total complaints', count('All'), 'inbox', 'brandc', 'All'],
    ['Pending', count('Pending'), 'clock', 'pending', 'Pending'],
    ['In progress', count('In Progress'), 'wrench', 'progress', 'In Progress'],
    ['Resolved', count('Resolved'), 'check', 'resolved', 'Resolved']
  ], setFilter, filter);
  $('chips').innerHTML = ['All', ...Object.keys(STATUS)].map(s => `
    <button class="chip ${s === filter ? 'active' : ''}" onclick="setFilter('${s}')">${s}<em>${count(s)}</em></button>`).join('');

  const q = $('search').value.trim().toLowerCase();
  const rows = complaints.filter(c =>
    (filter === 'All' || c.status === filter) &&
    `${c.id} ${c.title} ${c.location} ${c.category}`.toLowerCase().includes(q));

  $('list').innerHTML = rows.map(c => `
    <article class="item" onclick="openDetails(complaints.find(x => x.id === ${c.id}))">
      ${catIcon(c.category)}
      <div class="item-main">
        <h4>${esc(c.title)}</h4>
        <div class="meta"><span class="mono">#${c.id}</span> · ${icon('pin', 13)}${esc(c.location)} · ${fmtDate(c.createdAt)}</div>
      </div>
      ${prio(c.priority)}
      ${pill(c.status)}
      ${icon('chevron')}
    </article>`).join('') || (complaints.length
    ? emptyState('No matching complaints', 'Nothing matches this filter or search.', '<button class="btn ghost sm" onclick="clearFilters()">Clear filters</button>')
    : emptyState('No complaints yet', 'Report your first issue and track it here until it is fixed.', `<button class="btn primary sm" onclick="newComplaint()">${icon('plus', 16)}New complaint</button>`));
}

$('search').oninput = renderList;

onSubmit(form, async data => {
  const c = await api('/api/complaints', 'POST', data);
  toast(`Complaint #${c.id} submitted successfully`);
  form.reset();
  hide('modal');
  $('search').value = '';
  filter = 'All';
  await load();
});

// coming back to this tab shows the latest status set by the admin
document.addEventListener('visibilitychange', () => document.hidden || load());
load();
