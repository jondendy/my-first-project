// trick.js
const express = require('express');
const app = express();
const db = require('./db');

app.use(express.json());

app.post('/submit', (req, res) => {
  const obj = req.body;
  db.saveSubmission(obj);
  res.json({ message: 'Submission saved successfully' });
});

app.get('/submissions', (req, res) => {
  const limit = req.query.limit || 20;
  const submissions = db.getRecentSubmissions(limit);
  res.json(submissions);
});

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});
