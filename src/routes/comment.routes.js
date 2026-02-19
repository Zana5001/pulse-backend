const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const {
  addComment,
  getComments
} = require("../controllers/comment.controller");

router.post("/:postId", auth, addComment);
router.get("/:postId", auth, getComments);

module.exports = router;
