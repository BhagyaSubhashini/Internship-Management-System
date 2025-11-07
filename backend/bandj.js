const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

// Create a connection to the database
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Replace with your MySQL username
  password: '', // Replace with your MySQL password
  database: 'mydatabase' // Replace with your database name
});

// Connect to the database
db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database:', err);
    return;
  }
  console.log('Connected to the database');
});

// Login endpoint
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const query = 'SELECT * FROM users WHERE email = ? AND password = ?';
  db.query(query, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (results.length > 0) {
      res.json({ success: true, message: 'Login successful' });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

// Add this endpoint to your existing server.js
app.get('/counts', (req, res) => {
  const internQuery = 'SELECT COUNT(*) AS internCount FROM interns';
  const nonInternQuery = 'SELECT COUNT(*) AS nonInternCount FROM employees WHERE is_intern = 0';

  db.query(internQuery, (err, internResults) => {
    if (err) {
      return res.status(500).json({ success: false, error: 'Database error' });
    }

    db.query(nonInternQuery, (err, nonInternResults) => {
      if (err) {
        return res.status(500).json({ success: false, error: 'Database error' });
      }

      res.json({
        success: true,
        internCount: internResults[0].internCount,
        nonInternCount: nonInternResults[0].nonInternCount,
      });
    });
  });
});
app.get('/interns', (req, res) => {
  const query = 'SELECT * FROM interns';
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, error: 'Database error' });
    }
    res.json({ success: true, interns: results });
  });
});
app.put('/interns/:id', (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  const query = 'UPDATE interns SET name = ?, email = ? WHERE id = ?';
  db.query(query, [name, email, id], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, error: 'Database error' });
    }
    res.json({ success: true });
  });
});
app.delete('/interns/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM interns WHERE id = ?';
  db.query(query, [id], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, error: 'Database error' });
    }
    res.json({ success: true });
  });
});