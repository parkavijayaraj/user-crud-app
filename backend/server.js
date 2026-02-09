import express from "express";
import cors from "cors";
import { v4 as uuid } from "uuid";
import fs from "fs";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const DB_FILE = "./db.json";

const readDB = () => JSON.parse(fs.readFileSync(DB_FILE));
const writeDB = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));

app.get("/users", (req, res) => {
  const db = readDB();
  res.json(db.users);
});

app.post("/users", (req, res) => {
  const db = readDB();
  const newUser = { id: uuid(), ...req.body };
  db.users.push(newUser);
  writeDB(db);
  res.status(201).json(newUser);
});

app.put("/users/:id", (req, res) => {
  const db = readDB();
  db.users = db.users.map(u =>
    u.id === req.params.id ? { ...u, ...req.body } : u
  );
  writeDB(db);
  res.json({ message: "Updated" });
});

app.delete("/users/:id", (req, res) => {
  const db = readDB();
  db.users = db.users.filter(u => u.id !== req.params.id);
  writeDB(db);
  res.json({ message: "Deleted" });
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
