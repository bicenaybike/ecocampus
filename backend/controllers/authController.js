const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

async function register(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Eksik alan" });
    }

    
    const existing = await userModel.findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ message: "Email zaten kayıtlı" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await userModel.createUser(username, email, hashedPassword);

    return res.status(201).json(user);
  } catch (err) {
    console.error("REGISTER ERROR:",err);
   
    if (err.code === "23505") {
      return res.status(409).json({ message: "Email zaten kayıtlı" });
    }
    return res.status(500).json({ message: err.message || "Server error" });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    const user = await userModel.findUserByEmail(email);
    if (!user) return res.status(401).json({ message: "Hatalı bilgi" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Hatalı bilgi" });

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.json({ token });
  } catch (err) {
    return res.status(500).json({ message: err.message || "Server error" });
  }
}

module.exports = { register, login };