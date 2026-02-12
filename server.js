// ===== Import dependencies =====
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

// ===== Create Express app =====
const app = express();
app.use(cors());
app.use(express.json());

// ===== MySQL Database connection =====
const db = mysql.createConnection({
  host: "localhost",       // usually localhost
  user: "root",            // your MySQL username
  password: "Poojitha@123",// <--- CHANGE THIS to your MySQL password
  database: "outpro_website"
});

// Connect to MySQL
db.connect((err) => {
  if (err) throw err;
  console.log("Connected to MySQL database");
});

// ===== Test route =====
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// ===== Contact form route =====
app.post("/contact", (req, res) => {
  console.log("Received contact request");       // log that request came
  console.log("Request body:", req.body);        // log data sent by frontend

  const { name, email, message } = req.body;

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.log("Database error:", err);       // log the actual MySQL error
      return res.status(500).send("Error saving contact");
    }
    console.log("Message saved successfully:", result); // log success
    res.send("Message saved successfully");
  });
});


// ===== Start server =====
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
