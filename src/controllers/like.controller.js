const pool = require("../config/db");

exports.toggleLike = async (req, res) => {
  try {
    const { postId } = req.params;
    const userId = req.user.id;

    // Check if already liked
    const existing = await pool.query(
      "SELECT * FROM likes WHERE user_id = $1 AND post_id = $2",
      [userId, postId]
    );

    if (existing.rows.length > 0) {
      // Unlike
      await pool.query(
        "DELETE FROM likes WHERE user_id = $1 AND post_id = $2",
        [userId, postId]
      );
      return res.json({ message: "Unliked" });
    }

    // Like
    await pool.query(
      "INSERT INTO likes (user_id, post_id) VALUES ($1, $2)",
      [userId, postId]
    );

    res.json({ message: "Liked" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
