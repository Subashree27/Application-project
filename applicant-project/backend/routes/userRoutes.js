const express = require("express");
const router = express.Router();
const User = require("../models/User");

// POST API
router.post("/create", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET API
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

module.exports = router;
