const pool = require("../config/db");

exports.addComment = async (req, res) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;

    const newComment = await pool.query(
      `INSERT INTO comments (user_id, post_id, content)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [req.user.id, postId, content]
    );

    res.status(201).json(newComment.rows[0]);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getComments = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await pool.query(
      `SELECT comments.*, users.username
       FROM comments
       JOIN users ON comments.user_id = users.id
       WHERE post_id = $1
       ORDER BY created_at ASC`,
      [postId]
    );

    res.json(comments.rows);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
