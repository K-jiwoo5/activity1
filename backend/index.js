const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "todo_db"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected");
});

app.get("/todos", (req, res) => {
  db.query("SELECT * FROM todos", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

app.post("/todos", (req, res) => {
  const { task } = req.body;
  db.query("INSERT INTO todos (task) VALUES (?)", [task], err => {
    if (err) return res.json(err);
    res.json({ message: "Task added" });
  });
});

app.put("/todos/:id", (req, res) => {
  const { id } = req.params;
  db.query("UPDATE todos SET status = 1 WHERE id = ?", [id], err => {
    if (err) return res.json(err);
    res.json({ message: "Task completed" });
  });
});

app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM todos WHERE id = ?", [id], err => {
    if (err) return res.json(err);
    res.json({ message: "Task deleted" });
  });
});

app.listen(8080, () => {
  console.log("Server running on 8080");
});
