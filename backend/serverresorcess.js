const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 5075;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Replace with your MySQL username
  password: '', // Replace with your MySQL password
  database: 'temp01' // Replace with your database name
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
  } else {
    console.log('Connected to MySQL database');
  }
});

// Fetch Resources Endpoint
app.get('/api/resources', (req, res) => {
  const query = 'SELECT * FROM resources';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching resources:', err);
      res.status(500).send('Error fetching resources');
    } else {
      res.json(results);
    }
  });
});

// POST endpoint to insert data into the resources table
app.post('/resources', (req, res) => {
  const { name, description, file_url } = req.body;

  const query = 'INSERT INTO resources (name, description, file_url) VALUES (?, ?, ?)';
  db.query(query, [name, description, file_url], (err, result) => {
    if (err) {
      console.error('Error inserting data:', err);
      return res.status(500).json({ error: 'Failed to insert data' });
    }
    res.status(201).json({ message: 'Resource added successfully!', id: result.insertId });
  });
});

// Start the server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});