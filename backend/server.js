require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

// Database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'temp01'
});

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
  const query = 'SELECT * FROM users WHERE email = ?';

  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (results.length === 0) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    const user = results[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    res.json({ success: true, message: 'Login successful', user: { id: user.id, email: user.email, role: user.role } });
  });
});

// Add a new admin
app.post('/add-admin', async (req, res) => {
  const { email, password, role } = req.body;

  // Validate input
  if (!email || !password || !role) {
    return res.status(400).json({ success: false, message: 'Email, password, and role are required' });
  }

  // Hash the password
  const hashedPassword = await bcrypt.hash(password, 10);

  const query = 'INSERT INTO users (email, password, role) VALUES (?, ?, ?)';
  db.query(query, [email, hashedPassword, role], (err, results) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({ success: false, message: 'Email already exists' });
      }
      return res.status(500).json({ success: false, error: 'Database error' });
    }
    res.json({ success: true, message: 'Admin created successfully' });
  });
});

// Change password
app.post('/change-password', async (req, res) => {
  const { email, oldPassword, newPassword } = req.body;

  // Validate input
  if (!email || !oldPassword || !newPassword) {
    return res.status(400).json({ success: false, message: 'Email, old password, and new password are required' });
  }

  // Fetch the user
  const query = 'SELECT * FROM users WHERE email = ?';
  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).json({ success: false, error: 'Database error' });
    if (results.length === 0) return res.status(404).json({ success: false, message: 'User not found' });

    const user = results[0];

    // Verify old password
    const passwordMatch = await bcrypt.compare(oldPassword, user.password);
    if (!passwordMatch) return res.status(401).json({ success: false, message: 'Incorrect old password' });

    // Hash the new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update the password
    const updateQuery = 'UPDATE users SET password = ? WHERE email = ?';
    db.query(updateQuery, [hashedPassword, email], (err) => {
      if (err) return res.status(500).json({ success: false, error: 'Database error' });
      res.json({ success: true, message: 'Password updated successfully' });
    });
  });
});

// Get intern and non-intern counts
app.get('/counts', (req, res) => {
  const internQuery = 'SELECT COUNT(*) AS internCount FROM intern WHERE role = "intern"';
  const nonInternQuery = 'SELECT COUNT(*) AS nonInternCount FROM intern WHERE role = "non-intern"';


  db.query(internQuery, (err, internResults) => {
    if (err) return res.status(500).json({ success: false, error: 'Database error' });

    db.query(nonInternQuery, (err, nonInternResults) => {
      if (err) return res.status(500).json({ success: false, error: 'Database error' });

      res.json({
        success: true,
        internCount: internResults[0].internCount,
        nonInternCount: nonInternResults[0].nonInternCount,
      });
    });
  });
});

// Get all interns
app.get('/interns', (req, res) => {
  const query = 'SELECT * FROM intern WHERE role = "intern"';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ success: false, error: 'Database error' });
    res.json({ success: true, interns: results });
  });
});

// Update an intern
app.put('/interns/:id', (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  const query = 'UPDATE intern SET name = ?, email = ? WHERE id = ?';
  db.query(query, [name, email, id], (err) => {
    if (err) return res.status(500).json({ success: false, error: 'Database error' });
    res.json({ success: true });
  });
});

// Delete an intern
app.delete('/interns/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM intern WHERE id = ?';
  db.query(query, [id], (err) => {
    if (err) return res.status(500).json({ success: false, error: 'Database error' });
    res.json({ success: true });
  });
});
//-------------------------------------------------------------------------------
// Get all non-interns
app.get('/non-interns', (req, res) => {
  const query = 'SELECT * FROM intern WHERE role = "non-intern"';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ success: false, error: 'Database error' });
    res.json({ success: true, interns: results });
  });
});

// Update an intern
app.put('/non-interns/:id', (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  const query = 'UPDATE intern SET name = ?, email = ? WHERE id = ?';
  db.query(query, [name, email, id], (err) => {
    if (err) return res.status(500).json({ success: false, error: 'Database error' });
    res.json({ success: true });
  });
});

// Delete an intern
app.delete('/non-interns/:id', (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM intern WHERE id = ?';
  db.query(query, [id], (err) => {
    if (err) return res.status(500).json({ success: false, error: 'Database error' });
    res.json({ success: true });
  });
});
//-----------------------------------------------------------------------------------------
// Add a new admin
app.post('/add-admin', async (req, res) => {
  const { email, password, role } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = 'INSERT INTO users (email, password, role) VALUES (?, ?, ?)';
    db.query(query, [email, hashedPassword, role], (err, results) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ success: false, message: 'Email already exists' });
        }
        return res.status(500).json({ success: false, error: 'Database error' });
      }
      res.json({ success: true, message: 'Admin created successfully' });
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Change password
app.post('/change-password', async (req, res) => {
  const { email, oldPassword, newPassword } = req.body;

  try {
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], async (err, results) => {
      if (err) return res.status(500).json({ success: false, error: 'Database error' });
      if (results.length === 0) return res.status(404).json({ success: false, message: 'User not found' });

      const user = results[0];
      const passwordMatch = await bcrypt.compare(oldPassword, user.password);
      if (!passwordMatch) return res.status(401).json({ success: false, message: 'Incorrect old password' });

      const hashedPassword = await bcrypt.hash(newPassword, 10);
      const updateQuery = 'UPDATE users SET password = ? WHERE email = ?';
      db.query(updateQuery, [hashedPassword, email], (err) => {
        if (err) return res.status(500).json({ success: false, error: 'Database error' });
        res.json({ success: true, message: 'Password updated successfully' });
      });
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// Remove admin
app.delete('/remove-admin/:id', (req, res) => {
  const { id } = req.params;

  const query = 'DELETE FROM users WHERE id = ?';
  db.query(query, [id], (err) => {
    if (err) return res.status(500).json({ success: false, error: 'Database error' });
    res.json({ success: true, message: 'Admin removed successfully' });
  });
});

// Get all admins
app.get('/admins', (req, res) => {
  const query = 'SELECT id, email, role FROM users WHERE role = "admin"';
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ success: false, error: 'Database error' });
    res.json({ success: true, admins: results });
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});