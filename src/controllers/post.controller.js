const pool = require("../config/db");

exports.createPost = async (req, res) => {
  try {
    const { content } = req.body;

    const newPost = await pool.query(
      `INSERT INTO posts (user_id, content)
       VALUES ($1, $2)
       RETURNING *`,
      [req.user.id, content]
    );

    res.status(201).json(newPost.rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getFeed = async (req, res) => {
  try {
    const posts = await pool.query(
      `SELECT posts.*, users.username
       FROM posts
       JOIN users ON posts.user_id = users.id
       ORDER BY posts.created_at DESC`
    );

    res.json(posts.rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
