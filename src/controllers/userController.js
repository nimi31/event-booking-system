const db = require("../config/db");

exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.params.id;

    const [rows] = await db.query(
      "SELECT * FROM bookings WHERE user_id = ?",
      [userId]
    );

    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};