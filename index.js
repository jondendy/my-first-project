// index.js
const express = require('express');
const app = express();
const db = require('./src/db');

app.use(express.json());

app.use('/api', require('./trick'));

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});
