const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Import Routes
const authRoutes = require("./routes/auth.routes");
const postRoutes = require("./routes/post.routes");
const likeRoutes = require("./routes/like.routes");
const commentRoutes = require("./routes/comment.routes");
const userRoutes = require("./routes/user.routes");

const app = express();

/*
=========================
MIDDLEWARE
=========================
*/

// Enable CORS (important for Vercel frontend)
app.use(
  cors({
    origin: "*", // Change to your frontend URL in production
  })
);

// Parse JSON bodies
app.use(express.json());

/*
=========================
ROUTES
=========================
*/

// Health check
app.get("/", (req, res) => {
  res.send("🚀 Pulse API is running");
});

// Authentication routes
app.use("/api/auth", authRoutes);

// Post routes
app.use("/api/posts", postRoutes);

// Like routes
app.use("/api/likes", likeRoutes);

// Comment routes
app.use("/api/comments", commentRoutes);

// User profile routes
app.use("/api/users", userRoutes);

/*
=========================
404 HANDLER
=========================
*/

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

/*
=========================
GLOBAL ERROR HANDLER
=========================
*/

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Internal server error",
  });
});

module.exports = app;
