const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "temp01",
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected!");
});

// Create Announcement
app.post("/api/announcements", (req, res) => {
  const { title, content, author_id, start_date, end_date, category, attachment_url } = req.body;
  const query = `
    INSERT INTO announcements (title, content, author_id, start_date, end_date, category, attachment_url)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(
    query,
    [title, content, author_id, start_date, end_date, category, attachment_url],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: result.insertId, message: "Announcement created!" });
    }
  );
});

// Get All Announcements
app.get("/api/announcements", (req, res) => {
  const query = "SELECT * FROM announcements";
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
});

// Delete Announcement by ID
app.delete("/api/announcements/:id", (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM announcements WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Announcement not found!" });
    }
    res.status(200).json({ message: "Announcement deleted successfully!" });
  });
});
// Get all posts
app.get('/posts', (req, res) => {
  db.query('SELECT * FROM posts ORDER BY date DESC', (err, results) => {
    if (err) {
      console.error('Error fetching posts:', err);
      return res.status(500).json({ message: 'Error fetching posts' });
    }
    res.json(results);
  });
});

// Create a new post
app.post('/posts', (req, res) => {
  const { title, content, category, author } = req.body;
  const query = 'INSERT INTO posts (title, content, category, author) VALUES (?, ?, ?, ?)';
  db.query(query, [title, content, category, author], (err, result) => {
    if (err) {
      console.error('Error creating post:', err);
      return res.status(500).json({ message: 'Error creating post' });
    }
    const newPost = {
      id: result.insertId,
      title,
      content,
      category,
      author,
      date: new Date(),
      likes: 0,
      comments: 0,
    };
    res.status(201).json(newPost);
  });
});

// Like a post
app.put('/posts/like/:id', (req, res) => {
  const { id } = req.params;
  db.query('UPDATE posts SET likes = likes + 1 WHERE id = ?', [id], (err) => {
    if (err) {
      console.error('Error liking post:', err);
      return res.status(500).json({ message: 'Error liking post' });
    }
    res.status(200).json({ message: 'Post liked successfully' });
  });
});

// Add a comment to a post
app.put('/posts/comment/:id', (req, res) => {
  const { id } = req.params;
  db.query('UPDATE posts SET comments = comments + 1 WHERE id = ?', [id], (err) => {
    if (err) {
      console.error('Error adding comment:', err);
      return res.status(500).json({ message: 'Error adding comment' });
    }
    res.status(200).json({ message: 'Comment added successfully' });
  });
});


// Start Server
const PORT = process.env.PORT || 5005;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
