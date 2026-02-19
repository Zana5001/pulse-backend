const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const { toggleLike } = require("../controllers/like.controller");

router.post("/:postId", auth, toggleLike);

module.exports = router;
