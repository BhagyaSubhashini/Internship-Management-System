require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// MySQL Database Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root", // Replace with your MySQL username
  password: "", // Replace with your MySQL password
  database: "temp01", // Replace with your database name
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    process.exit(1);
  }
  console.log("MySQL connected");
});

// Register Endpoint
app.post("/register", async (req, res) => {
  const { userId, password, role } = req.body;

  // Check if user already exists
  const checkUserQuery = "SELECT * FROM intern WHERE userId = ?";
  db.query(checkUserQuery, [userId], async (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });

    if (results.length > 0) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const insertUserQuery = "INSERT INTO intern (userId, password, role) VALUES (?, ?, ?)";
    db.query(insertUserQuery, [userId, hashedPassword, role], (err, results) => {
      if (err) return res.status(500).json({ error: "Database error" });
      res.status(201).json({ message: "User registered successfully" });
    });
  });
});

// Login Endpoint
app.post("/login", (req, res) => {
  const { userId, password } = req.body;

  // Find user
  const findUserQuery = "SELECT * FROM intern WHERE userId = ?";
  db.query(findUserQuery, [userId], async (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });

    if (results.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = results[0];

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });

    // Generate JWT token
    const token = jwt.sign({ userId: user.userId, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.json({ token, role: user.role, userId: user.userId });
  });
});

// Middleware to Authenticate Token
const authenticateToken = (req, res, next) => {
  const token = req.header("Authorization");
  if (!token) return res.status(403).json({ error: "Access denied" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    req.user = user;
    next();
  });
};

app.get('/profile/:userid', (req, res) => {
  const userid = req.params.userid;

  const query = 'SELECT * FROM internprofile WHERE userid = ?';
  db.query(query, [userid], (err, results) => {
    if (err) {
      console.error('Error executing query:', err);
      res.status(500).send('Error fetching profile');
      return;
    }

    if (results.length === 0) {
      res.status(404).send('Profile not found');
      return;
    }

    res.json(results[0]);
  });
});


// Start Server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));