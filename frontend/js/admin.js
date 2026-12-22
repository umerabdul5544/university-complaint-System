/* admin.js - admin dashboard: view all complaints, update status, summary report */
requireRole('admin');
renderUser();

let complaints = [];
const statuses = Object.keys(STATUS);
const categories = Object.keys(CATEGORIES);

// fill the filter dropdowns
$('catFilter').innerHTML += categories.map(c => `<option>${c}</option>`).join('');
$('statusFilter').innerHTML += statuses.map(s => `<option>${s}</option>`).join('');

// switch between "Complaints" and "Summary report"
document.querySelectorAll('#nav button').forEach(btn => (btn.onclick = () => {
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.view').forEach(v => (v.hidden = v.id !== btn.dataset.view));
}));
// system detected system architecture successfully
async function load() {
  try {
    complaints = await api('/api/complaints');
  } catch (err) {
    return toast(err.message, 'error');
  }
  const open = complaints.filter(c => c.status === 'Pending' || c.status === 'In Progress');
  const urgent = open.filter(c => c.priority === 'High').length;
  $('attention').textContent = open.length
    ? `${open.length} open complaint${open.length > 1 ? 's' : ''} need attention, ${urgent} marked as high priority.`
    : 'All caught up! There are no open complaints right now.';
  renderTable();
  renderSummary(open.length, urgent);
}

/* ---------- View 1: complaints table ---------- */
const filterStatus = status => { $('statusFilter').value = status; renderTable(); };
const clearFilters = () => { $('search').value = $('catFilter').value = $('statusFilter').value = ''; renderTable(); };

function renderTable() {
  const q = $('search').value.trim().toLowerCase();
  const cat = $('catFilter').value;
  const st = $('statusFilter').value;
  // clicking a stat tile filters the table by that status
  renderStats('stats', [
    ['Total complaints', complaints.length, 'inbox', 'brandc', ''],
    ['Pending', countBy(complaints, 'status', 'Pending'), 'clock', 'pending', 'Pending'],
    ['In progress', countBy(complaints, 'status', 'In Progress'), 'wrench', 'progress', 'In Progress'],
    ['Resolved', countBy(complaints, 'status', 'Resolved'), 'check', 'resolved', 'Resolved']
  ], filterStatus, st);
  const rows = complaints.filter(c =>
    (!cat || c.category === cat) && (!st || c.status === st) &&
    `${c.id} ${c.title} ${c.studentName} ${c.regNo} ${c.location}`.toLowerCase().includes(q));

  $('count').textContent = `${rows.length} of ${complaints.length}`;
  $('rows').innerHTML = rows.length ? rows.map(c => `
    <tr onclick="manage(${c.id})">
      <td class="mono">#${c.id}</td>
      <td><div class="t-main">${catIcon(c.category, 17)}<div><b>${esc(c.title)}</b><small>${esc(c.studentName)} · ${esc(c.regNo)}</small></div></div></td>
      <td>${esc(c.location)}</td>
      <td>${prio(c.priority)}</td>
      <td>${fmtDate(c.createdAt)}</td>
      <td>${pill(c.status)}</td>
      <td><button class="btn ghost sm">Manage</button></td>
    </tr>`).join('')
    : `<tr><td colspan="7">${complaints.length
      ? emptyState('No complaints found', 'Nothing matches the current filters.', '<button class="btn ghost sm" onclick="clearFilters()">Clear filters</button>')
      : emptyState('No complaints yet', 'Complaints submitted by students will appear here.')}</td></tr>`;
}
['search', 'catFilter', 'statusFilter'].forEach(id => ($(id).oninput = renderTable));

// open the drawer with an "update status" form
function manage(id) {
  const c = complaints.find(x => x.id === id);
  openDetails(c, `
    <form class="update" id="updateForm">
      <h5>Update status</h5>
      <div class="status-opts">
        ${statuses.map(s => `<label><input type="radio" name="status" value="${s}" ${s === c.status ? 'checked' : ''}>${pill(s)}</label>`).join('')}
      </div>
      <textarea name="remark" rows="3" maxlength="300" placeholder="Remark for the student (e.g. electrician assigned, will be fixed by tomorrow)">${esc(c.remark)}</textarea>
      <button type="submit" class="btn primary block">${icon('check', 17)}Save update</button>
    </form>`);

  onSubmit($('updateForm'), async data => {
    const sameStatus = data.status === c.status;
    if (sameStatus && data.remark.trim() === (c.remark || '')) return toast('Nothing changed. Pick a new status or edit the remark.', 'info');
    await api(`/api/complaints/${id}`, 'PATCH', data);
    toast(sameStatus ? `Remark updated for complaint #${id}` : `Complaint #${id} marked as ${data.status}`);
    hide('drawer');
    await load();
  });
}

/* ---------- View 2: summary report ---------- */
function renderSummary(openCount, urgent) {
  const total = complaints.length;
  const resolved = countBy(complaints, 'status', 'Resolved');
  const pct = n => (total ? Math.round((n / total) * 100) : 0);

  $('reportDate').textContent = `CampusCare · Generated on ${new Date().toLocaleString('en-GB', { dateStyle: 'long', timeStyle: 'short' })}`;
  renderStats('summaryStats', [
    ['Total complaints', total, 'inbox', 'brandc'],
    ['Open complaints', openCount, 'clock', 'pending'],
    ['High priority open', urgent, 'alert', 'rejected'],
    ['Resolution rate', `${pct(resolved)}%`, 'trend', 'resolved']
  ]);

  // horizontal bars - one per category
  const max = Math.max(1, ...categories.map(k => countBy(complaints, 'category', k)));
  $('catChart').innerHTML = categories.map(k => {
    const n = countBy(complaints, 'category', k);
    return `
      <div class="bar-row">
        <span>${icon(CATEGORIES[k], 15)}${k}</span>
        <div class="track"><div class="bar" style="width: calc((100% - 40px) * ${n / max})" data-tip="${k}: ${n} complaint${n === 1 ? '' : 's'}"></div><b>${n}</b></div>
      </div>`;
  }).join('');

  // stacked status bar + legend
  $('statusBar').innerHTML = statuses.map(s => {
    const n = countBy(complaints, 'status', s);
    return n ? `<span class="seg ${STATUS[s].cls}" style="flex:${n}" data-tip="${s}: ${n} (${pct(n)}%)"></span>` : '';
  }).join('') || '<span class="seg" style="flex:1; background: var(--line)"></span>';
  $('statusLegend').innerHTML = statuses.map(s => {
    const n = countBy(complaints, 'status', s);
    return `<li><span class="dot ${STATUS[s].cls}"></span>${s}<b>${n}</b><small>${pct(n)}%</small></li>`;
  }).join('');

  // category x status table
  const cells = list => [list.length, ...statuses.map(s => countBy(list, 'status', s)), countBy(list, 'priority', 'High')]
    .map(n => `<td>${n}</td>`).join('');
  $('summaryRows').innerHTML = categories.map(k =>
    `<tr><td><span>${catIcon(k, 15)}${k}</span></td>${cells(complaints.filter(c => c.category === k))}</tr>`).join('');
  $('summaryTotal').innerHTML = `<tr><td>Total</td>${cells(complaints)}</tr>`;
}

// coming back to this tab loads complaints submitted in the meantime
document.addEventListener('visibilitychange', () => document.hidden || load());
load();
