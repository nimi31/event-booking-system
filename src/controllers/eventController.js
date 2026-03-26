const db = require("../config/db");

// GET /events
exports.getEvents = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM events WHERE date > NOW()");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /events
exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, total_capacity } = req.body;

    if (!title || !date || !total_capacity) {
      return res.status(400).json({ error: "Missing fields" });
    }

    await db.query(
      "INSERT INTO events (title, description, date, total_capacity, remaining_tickets) VALUES (?, ?, ?, ?, ?)",
      [title, description, date, total_capacity, total_capacity]
    );

    res.json({ message: "Event created" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /events/:id/attendance
exports.markAttendance = async (req, res) => {
  try {
    const { booking_code } = req.body;

    const [booking] = await db.query(
      "SELECT * FROM bookings WHERE booking_code = ?",
      [booking_code]
    );

    if (booking.length === 0) {
      return res.status(404).json({ error: "Invalid code" });
    }

    await db.query(
      "INSERT INTO attendance (booking_code) VALUES (?)",
      [booking_code]
    );

    res.json({ message: "Attendance marked" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};