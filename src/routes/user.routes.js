const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth.middleware");
const { getProfile } = require("../controllers/user.controller");

router.get("/:username", auth, getProfile);

module.exports = router;
