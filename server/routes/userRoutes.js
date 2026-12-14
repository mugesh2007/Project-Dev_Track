const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const User = require("../models/User");

router.use(protect);

// GET /api/users
router.get("/", async (req, res) => {
  try {
    const users = await User.find().select("name email createdAt");
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error fetching users" });
  }
});

module.exports = router;
