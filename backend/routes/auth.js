const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/User");

const router = express.Router();

// In-memory storage for when MongoDB is not available
const inMemoryUsers = [];

// Register
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Check if database is connected
    if (mongoose.connection.readyState === 1) {
      // Use MongoDB
      const existingUser = await User.findOne({ email });
      if (existingUser) return res.status(400).json({ message: "Email already in use" });
      const hashedPassword = await bcrypt.hash(password, 10);
      const user = new User({ username, email, password: hashedPassword });
      await user.save();
      res.status(201).json({ message: "User registered successfully" });
    } else {
      // Use in-memory storage
      const existingUser = inMemoryUsers.find(user => user.email === email);
      if (existingUser) return res.status(400).json({ message: "Email already in use" });
      
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
        id: Date.now().toString(),
        username,
        email,
        password: hashedPassword,
        likedItems: [],
        cart: [],
        createdAt: new Date()
      };
      inMemoryUsers.push(newUser);
      res.status(201).json({ message: "User registered successfully" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Check if database is connected
    if (mongoose.connection.readyState === 1) {
      // Use MongoDB
      const user = await User.findOne({ email });
      if (!user) return res.status(400).json({ message: "Invalid credentials" });
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "fallback-secret", { expiresIn: "7d" });
      res.json({ token, user: { id: user._id, username: user.username, email: user.email, likedItems: user.likedItems, cart: user.cart } });
    } else {
      // Use in-memory storage
      const user = inMemoryUsers.find(user => user.email === email);
      if (!user) return res.status(400).json({ message: "Invalid credentials" });
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || "fallback-secret", { expiresIn: "7d" });
      res.json({ token, user: { id: user.id, username: user.username, email: user.email, likedItems: user.likedItems, cart: user.cart } });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;