const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const {
  createPost,
  getFeed,
} = require("../controllers/post.controller");

// Create post (protected)
router.post("/", auth, createPost);

// Get chronological feed (protected)
router.get("/feed", auth, getFeed);

module.exports = router;
