// Server, stores Tasks / To-Dos
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

// SQLite database
const dbPath = path.resolve(__dirname, "tasks.db");
const db = new sqlite3.Database(dbPath);

// Creates tasks table if it doesn't exist
db.run(`CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT
)`);

// Gets all Tasks from Database
app.get("/tasks", (res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Creates a new Task in the Database
app.post("/tasks", (req, res) => { // Gets the task's ID
  const { title, description } = req.body; // Checks for a title, if there is none -> Error
  if (!title) return res.status(400).json({ error: "Title is required" });

  db.run(
    "INSERT INTO tasks (title, description) VALUES (?, ?)", // Gets the task values
    [title, description || ""],
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, title, description }); // Confirmation message
    }
  );
});

// Updates an existing task
app.put("/tasks/:id", (req, res) => { // Gets the task's ID
  const { title, description } = req.body;
  db.run(
    "UPDATE tasks SET title = ?, description = ? WHERE id = ?",
    [title, description, req.params.id], // Actual update to task
    function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes }); // Confirmation message
    }
  );
});

// Deletes a task
app.delete("/tasks/:id", (req, res) => { // Gets the task's ID
  db.run("DELETE FROM tasks WHERE id = ?", [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes }); // Confirmation message
  });
});

// Checks if it's / the backend is running
app.listen(port, () => {
  console.log(`Backend running at http://localhost:${port}`);
});
