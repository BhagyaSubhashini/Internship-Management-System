require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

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

// ✅ Register Endpoint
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

// ✅ Login Endpoint
app.post("/login", (req, res) => {
    const { userId, password } = req.body;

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

// ✅ Middleware to Authenticate Token
const authenticateToken = (req, res, next) => {
    const token = req.header("Authorization")?.split(" ")[1]; // Extract token from "Bearer <token>"
    if (!token) return res.status(403).json({ error: "Access denied" });

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: "Invalid token" });
        req.user = user;
        next();
    });
};

// ✅ Fetch User Profile (Protected Route)
app.get('/profile/:userId', authenticateToken, (req, res) => {
  const { userId } = req.params;

  const query = "SELECT userId, name, email, bio, profile_pic, phone_number, date_of_birth, gender, nationality, address, city, state_province, languages_spoken  FROM intern WHERE userId = ?";
  db.query(query, [userId], (err, results) => {
      if (err) return res.status(500).json({ error: "Database error" });

      if (results.length === 0) {
          return res.status(404).json({ error: "Profile not found" });
      }

      res.json(results[0]);
  });
});
/// ✅ Update User Profile
app.put('/profile/:userId', authenticateToken, (req, res) => {
    const { userId } = req.params;
    const { 
        name, email, bio, profile_pic, phone_number, date_of_birth, gender, 
        nationality, address, city, state_province, languages_spoken 
    } = req.body;

    const updateQuery = `
        UPDATE intern 
        SET name=?, email=?, bio=?, profile_pic=?, phone_number=?, date_of_birth=?, 
            gender=?, nationality=?, address=?, city=?, state_province=?, languages_spoken=? 
        WHERE userId=?`;

    db.query(updateQuery, [
        name, email, bio, profile_pic, phone_number, date_of_birth, gender, 
        nationality, address, city, state_province, languages_spoken, userId
    ], (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });

        if (results.affectedRows === 0) {
            return res.status(404).json({ error: "Profile not found" });
        }

        res.json({ message: "Profile updated successfully" });
    });
});



// Fetch Professional Details
app.get('/profile/:userId/professional-details', authenticateToken, (req, res) => {
    const { userId } = req.params;

    const query = `
        SELECT userId, companyName, roleJobTitle, startDate, endDate, internshipType, 
               workLocation, currentSalary, previousEmployers, yearsOfExperience 
        FROM professional_details 
        WHERE userId = ?`;
    db.query(query, [userId], (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });

        if (results.length === 0) {
            return res.status(404).json({ error: "Professional details not found" });
        }

        res.json(results[0]);
    });
});

// Update Professional Details
app.put('/profile/:userId/professional-details', authenticateToken, (req, res) => {
    const { userId } = req.params;
    const { 
        companyName, roleJobTitle, startDate, endDate, internshipType, 
        workLocation, currentSalary, previousEmployers, yearsOfExperience 
    } = req.body;

    const upsertQuery = `
        INSERT INTO professional_details (userId, companyName, roleJobTitle, startDate, endDate, internshipType, 
                                          workLocation, currentSalary, previousEmployers, yearsOfExperience)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE 
            companyName = VALUES(companyName),
            roleJobTitle = VALUES(roleJobTitle),
            startDate = VALUES(startDate),
            endDate = VALUES(endDate),
            internshipType = VALUES(internshipType),
            workLocation = VALUES(workLocation),
            currentSalary = VALUES(currentSalary),
            previousEmployers = VALUES(previousEmployers),
            yearsOfExperience = VALUES(yearsOfExperience)`;

    db.query(upsertQuery, [
        userId, companyName, roleJobTitle, startDate, endDate, internshipType, 
        workLocation, currentSalary, previousEmployers, yearsOfExperience
    ], (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });

        res.json({ message: "Professional details saved successfully" });
    });
});


// Get professional details for a specific intern by userId
app.get('/professional-details/:userId', (req, res) => {
    const { userId } = req.params;
    const query = 'SELECT * FROM professional_details WHERE userId = ?';
    db.query(query, [userId], (err, results) => {
      if (err) {
        return res.status(500).json({ success: false, message: 'Error fetching professional details' });
      }
      res.json({ success: true, professionalDetails: results });
    });
  });

//--------------------------------------------------------------------------------------
// Fetch Project Details
app.get('/profile/projects/:userId', authenticateToken, (req, res) => {
    const { userId } = req.params;

    const query = `
        SELECT id, userId, projectTitle, projectDescription, technologiesUsed, 
               projectStartDate, projectEndDate, projectRole, projectOutcome, projectFile
        FROM projects
        WHERE userId = ?`;

    db.query(query, [userId], (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });

        if (results.length === 0) {
            return res.status(404).json({ error: "Project details not found" });
        }

        res.json(results);
    });
});
// Update or Insert Project Details
app.put('/profile/:userId/projects', authenticateToken, (req, res) => {
    const { userId } = req.params;
    const { 
        projectTitle, projectDescription, technologiesUsed, 
        projectStartDate, projectEndDate, projectRole, projectOutcome, projectFile 
    } = req.body;

    const upsertQuery = `
        INSERT INTO projects (userId, projectTitle, projectDescription, technologiesUsed, 
                              projectStartDate, projectEndDate, projectRole, projectOutcome, projectFile)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON DUPLICATE KEY UPDATE 
            projectTitle = VALUES(projectTitle),
            projectDescription = VALUES(projectDescription),
            technologiesUsed = VALUES(technologiesUsed),
            projectStartDate = VALUES(projectStartDate),
            projectEndDate = VALUES(projectEndDate),
            projectRole = VALUES(projectRole),
            projectOutcome = VALUES(projectOutcome),
            projectFile = VALUES(projectFile)`;

    db.query(upsertQuery, [
        userId, projectTitle, projectDescription, technologiesUsed, 
        projectStartDate, projectEndDate, projectRole, projectOutcome, projectFile
    ], (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });

        res.json({ message: "Project details saved successfully" });
    });
});
// Get Project Details for a specific user by userId
app.get('/projects/:userId', (req, res) => {
    const { userId } = req.params;
    const query = 'SELECT * FROM projects WHERE userId = ?';
    db.query(query, [userId], (err, results) => {
      if (err) {
        return res.status(500).json({ success: false, message: 'Error fetching project details' });
      }
      res.json({ success: true, projectDetails: results });
    });
});

app.delete('/remove-admin/:id', async (req, res) => {
    const { id } = req.params;
    const { password } = req.body;
  
    // Verify the password
    const admin = await Admin.findById(id);
    if (!admin || !(await bcrypt.compare(password, admin.password))) {
      return res.status(400).json({ success: false, message: 'Invalid password' });
    }
  
    // Delete the admin
    await Admin.findByIdAndDelete(id);
    res.json({ success: true, message: 'Admin deleted successfully' });
  });

// ✅ Start Server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
