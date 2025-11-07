const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Create connection to MySQL database
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // Replace with your MySQL username
  password: '', // Replace with your MySQL password
  database: 'temp01' // Replace with your database name
});

// Connect to MySQL
db.connect((err) => {
  if (err) {
    throw err;
  }
  console.log('MySQL connected...');
});

// Route to fetch professional details
app.get('/api/professional-details/:userId', (req, res) => {
  const userId = req.params.userId;
  const sql = `SELECT * FROM professional_details WHERE userId = ?`;
  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

// Route to fetch all professional details (without userId filter)
app.get('/api/professional-details', (req, res) => {
  const sql = 'SELECT * FROM professional_details';
  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Database query error', error: err });
    }
    res.json({ success: true, professionalDetails: result });
  });
});



// Start server
const PORT = 5089;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});