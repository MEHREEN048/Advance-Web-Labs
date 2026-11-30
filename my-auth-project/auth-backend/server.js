const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: process.env.DB_PASSWORD || 'mehreen@048rn.',
  database: 'auth_db'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.message);
    return;
  }
  console.log('Connected to MySQL database!');
});

// Middleware to verify JWT
function verifyToken(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).send("Token required");

  jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret', (err, data) => {
    if (err) return res.status(403).send("Invalid token");
    req.userId = data.id;
    next();
  });
}

// Register route
app.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).send("Username and password are required");
    }

    const hashed = await bcrypt.hash(password, 10);
    db.query("INSERT INTO users (username, password) VALUES (?, ?)", [username, hashed], (err) => {
      if (err) {
        console.error("Register SQL Error:", err);
        return res.status(500).send(err.message);
      }
      res.send("User registered");
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).send("Server error");
  }
});

// Login route
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).send("Username and password are required");
  }

  db.query("SELECT * FROM users WHERE username = ?", [username], async (err, results) => {
    if (err) {
      console.error("Login SQL Error:", err);
      return res.status(500).send(err.message);
    }
    if (!results || results.length === 0) {
      return res.status(401).send("User not found");
    }

    const match = await bcrypt.compare(password, results[0].password);
    if (!match) return res.status(401).send("Incorrect password");

    const token = jwt.sign({ id: results[0].id }, process.env.JWT_SECRET || 'fallback_secret', { expiresIn: '1h' });
    res.json({ token });
  });
});

// Protected route
app.get('/protected', verifyToken, (req, res) => {
  res.send("This is a protected route");
});

// Task 1: Protected Profile Update API
app.put('/update-profile', verifyToken, (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).send("Name and email are required");
  }

  const sql = "UPDATE users SET name = ?, email = ? WHERE id = ?";
  db.query(sql, [name, email, req.userId], (err) => {
    if (err) {
      console.error("Update Profile SQL Error:", err);
      return res.status(500).send("Database error");
    }
    res.send("Profile updated successfully");
  });
});

// Start server
const server = app.listen(5000, '0.0.0.0', () => {
  console.log('Backend running on port 5000');
});

server.on('error', (err) => {
  console.error('Server error:', err);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
});
