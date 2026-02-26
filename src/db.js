// src/db.js
const sqlite3 = require('better-sqlite3');
const db = sqlite3('./data/app.db');

const initDb = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY,
      created_at TEXT,
      data TEXT
    );
  `);
};

const saveSubmission = (obj) => {
  const data = JSON.stringify(obj);
  const createdAt = new Date().toISOString();
  db.prepare('INSERT INTO submissions (created_at, data) VALUES (?, ?)').run(createdAt, data);
};

const getRecentSubmissions = (limit = 20) => {
  const rows = db.prepare('SELECT * FROM submissions ORDER BY created_at DESC LIMIT ?').all(limit);
  return rows.map((row) => JSON.parse(row.data));
};

initDb();

module.exports = { saveSubmission, getRecentSubmissions };
