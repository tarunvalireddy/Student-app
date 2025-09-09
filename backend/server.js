const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Database connection
const db = mysql.createConnection({
  host: "localhost",
  user: "studentuser",   // <-- new user
  password: "StrongPassword123",  // <-- your password
  database: "studentdb"
});


db.connect(err => {
  if (err) {
    console.error("DB connection failed:", err);
    return;
  }
  console.log("MySQL connected...");
});

// Routes
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});


app.post("/students", (req, res) => {
  const { name, age, grade } = req.body;
  db.query("INSERT INTO students (name, age, grade) VALUES (?, ?, ?)",
    [name, age, grade],
    (err, result) => {
      if (err) throw err;
      res.json({ id: result.insertId, name, age, grade });
    }
  );
});

app.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM students WHERE id = ?", [id], (err, result) => {
    if (err) throw err;
    res.json({ message: "Student deleted" });
  });
});

// Start server
const PORT = 3000;
const HOST = "0.0.0.0";   // ✅ Listen on all interfaces
app.listen(PORT, HOST, () => console.log(`Backend running on http://${HOST}:${PORT}`));



const path = require('path');
app.get('/favicon.ico', (req, res) => {
  res.sendFile(path.join(__dirname, 'favicon.ico'));
});

