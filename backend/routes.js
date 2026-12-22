/* routes.js - the API of the 3 modules. Every route returns [statusCode, data]. */
const { read, save, hash, now, nextId } = require('./db');

const CATEGORIES = ['Classroom', 'Laboratory', 'Furniture', 'Electricity', 'Internet', 'Other'];
const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];
const OPEN_ROUTES = ['POST /api/register', 'POST /api/login']; // no sign-in needed
// login token = user id + hash of it, so users stay signed in even after the server restarts
const tokenFor = user => `${user.id}.${hash(user.id + user.password)}`;

// stops the request with an error, e.g. check(title, 400, 'Title is required')
const check = (ok, status, error) => { if (!ok) throw { status, error }; };
const addHistory = (db, c, by, remark) =>
  db.status_updates.push({ id: nextId(db.status_updates), complaintId: c.id, status: c.status, remark, by, at: c.updatedAt });

const routes = {
  /* ===== Module 1: User & Authentication ===== */
  'POST /api/register': ({ body: { name = '', regNo = '', email = '', password = '' }, db }) => {
    email = email.trim().toLowerCase();
    check(name.trim() && regNo.trim() && email && password, 400, 'All fields are required');
    check(/^\S+@\S+\.\S+$/.test(email), 400, 'Please enter a valid email address');
    check(password.length >= 6, 400, 'Password must be at least 6 characters');
    check(!db.users.some(u => u.email === email), 409, 'This email is already registered');
    db.users.push({ id: nextId(db.users), name: name.trim(), regNo: regNo.trim().toUpperCase(), email, password: hash(password), role: 'student', createdAt: now() });
    return [201, { message: 'Account created. Please sign in.' }];
  },

  'POST /api/login': ({ body, db }) => {
    const user = db.users.find(u => u.email === String(body.email).trim().toLowerCase() && u.password === hash(body.password));
    check(user, 401, 'Invalid email or password');
    const { password, ...safeUser } = user;
    return [200, { token: tokenFor(user), user: safeUser }];
  },

  /* ===== Module 2: Complaints (students submit, both roles view) =====(CRUD OPERATION) */
  'GET /api/complaints': ({ user, db }) => [200, db.complaints
    .filter(c => user.role === 'admin' || c.studentId === user.id)
    .map(c => {
      const student = db.users.find(u => u.id === c.studentId) || {};
      return { ...c, studentName: student.name, regNo: student.regNo, history: db.status_updates.filter(h => h.complaintId === c.id) };
    })
    .reverse()],

  'POST /api/complaints': ({ body: { title = '', category, location = '', description = '', priority = 'Medium' }, user, db }) => {
    check(user.role === 'student', 403, 'Only students can submit complaints');
    check(title.trim() && location.trim() && description.trim(), 400, 'Title, location and description are required');
    check(CATEGORIES.includes(category), 400, 'Please select a valid category');
    check(PRIORITIES.includes(priority), 400, 'Please select a valid priority');
    const complaint = {
      id: nextId(db.complaints, 1001), studentId: user.id, title: title.trim(), category, location: location.trim(),
      description: description.trim(), priority, status: 'Pending', remark: '', createdAt: now(), updatedAt: now()
    };
    db.complaints.push(complaint);
    addHistory(db, complaint, user.name, 'Complaint submitted');
    return [201, complaint];
  },

  /* ===== Module 3: Admin management (summary report is built in the browser) ===== */
  'PATCH /api/complaints/:id': ({ body, user, db, id }) => {
    check(user.role === 'admin', 403, 'Only the administrator can update complaints');
    const complaint = db.complaints.find(c => c.id === id);
    check(complaint, 404, 'Complaint not found');
    check(STATUSES.includes(body.status), 400, 'Please select a valid status');
    Object.assign(complaint, { status: body.status, remark: String(body.remark || '').trim(), updatedAt: now() });
    addHistory(db, complaint, user.name, complaint.remark);
    return [200, complaint];
  }
};

// finds the route, checks sign-in, runs it and saves the database if something changed
module.exports = (method, url, body, token) => {
  const route = `${method} ${url.replace(/\/\d+$/, '/:id')}`;
  const db = read();
  const user = db.users.find(u => tokenFor(u) === token);
  check(routes[route], 404, 'Route not found');
  check(user || OPEN_ROUTES.includes(route), 401, 'Please sign in first');
  const result = routes[route]({ body, user, db, id: Number(url.split('/')[3]) });
  if (method !== 'GET') save(db);
  return result;
};
