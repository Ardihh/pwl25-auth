import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

const users = []; // untuk simpan refresh token sederhana

export const register = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ message: "Username & password required" });

  const hashedPassword = bcrypt.hashSync(password, 10);
  const sql = "INSERT INTO users (username, password) VALUES (?, ?)";
  db.query(sql, [username, hashedPassword], (err) => {
    if (err) return res.status(500).json({ message: "Error registering user" });
    res.json({ message: "User registered successfully" });
  });
};

export const login = (req, res) => {
  const { username, password } = req.body;
  db.query("SELECT * FROM users WHERE username = ?", [username], (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });
    if (results.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = results[0];
    const valid = bcrypt.compareSync(password, user.password);
    if (!valid) return res.status(401).json({ message: "Wrong password" });

    const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "10m" });
    const refreshToken = jwt.sign({ id: user.id }, process.env.JWT_REFRESH_SECRET);
    users.push(refreshToken);

    res.json({ token, refreshToken });
  });
};

export const refreshToken = (req, res) => {
  const { token } = req.body;
  if (!token) return res.sendStatus(401);
  if (!users.includes(token)) return res.sendStatus(403);

  jwt.verify(token, process.env.JWT_REFRESH_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    const accessToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "10m" });
    res.json({ token: accessToken });
  });
};

export const logout = (req, res) => {
  const { token } = req.body;
  const index = users.indexOf(token);
  if (index > -1) users.splice(index, 1);
  res.json({ message: "Logged out successfully" });
};
