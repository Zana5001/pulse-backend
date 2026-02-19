const pool = require("../config/db");

exports.getProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const user = await pool.query(
      "SELECT id, username, bio, profile_picture, created_at FROM users WHERE username = $1",
      [username]
    );

    if (user.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const followersCount = await pool.query(
      "SELECT COUNT(*) FROM followers WHERE following_id = $1",
      [user.rows[0].id]
    );

    const followingCount = await pool.query(
      "SELECT COUNT(*) FROM followers WHERE follower_id = $1",
      [user.rows[0].id]
    );

    res.json({
      ...user.rows[0],
      followers: followersCount.rows[0].count,
      following: followingCount.rows[0].count
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
