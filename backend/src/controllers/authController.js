const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

async function register(req, res) {
  const { username, email, password, fullName, role, ethAddress } = req.body;
  if (!username || !email || !password) return res.status(400).json({ error: "Missing fields" });

  const existing = await User.findOne({ $or: [{ username }, { email }] });
  if (existing) return res.status(400).json({ error: "User exists" });

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, passwordHash: hash, fullName, role, ethAddress });
  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ user: { id: user._id, username, email, role }, token });
}

async function login(req, res) {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(400).json({ error: "Invalid creds" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({ error: "Invalid creds" });

  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });
  res.json({ user: { id: user._id, username: user.username, email: user.email, role: user.role, ethAddress: user.ethAddress }, token });
}

module.exports = { register, login };
