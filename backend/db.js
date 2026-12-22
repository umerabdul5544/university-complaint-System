/* db.js - reads and writes the local JSON database (database/db.json) */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FILE = path.join(__dirname, '..', 'database', 'db.json');

const hash = text => crypto.createHash('sha256').update(String(text)).digest('hex');
const now = () => new Date().toISOString();
const nextId = (rows, start = 1) => Math.max(start - 1, ...rows.map(r => r.id)) + 1;
const read = () => JSON.parse(fs.readFileSync(FILE, 'utf8'));
const save = db => fs.writeFileSync(FILE, JSON.stringify(db, null, 2));

// first run: create the database (3 tables) with the default admin account
if (!fs.existsSync(FILE)) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  save({
    users: [{ id: 1, name: 'Maintenance Admin', regNo: '', email: 'adminpanel@gmail.com', password: hash('Admin123'), role: 'admin', createdAt: now() }],
    complaints: [],
    status_updates: []
  });
}

module.exports = { read, save, hash, now, nextId };
