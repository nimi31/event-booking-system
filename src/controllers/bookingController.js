const db = require("../config/db");
const { v4: uuidv4 } = require("uuid");

exports.createBooking = async (req, res) => {
  const connection = await db.getConnection();

  try {
    const { user_id, event_id } = req.body;

    if (!user_id || !event_id) {
      throw new Error("Missing fields");
    }

    await connection.beginTransaction();

    const [events] = await connection.query(
      "SELECT remaining_tickets FROM events WHERE id = ? FOR UPDATE",
      [event_id]
    );

    if (events.length === 0) {
      throw new Error("Event not found");
    }

    if (events[0].remaining_tickets <= 0) {
      throw new Error("No tickets available");
    }

    const bookingCode = uuidv4();

    await connection.query(
      "INSERT INTO bookings (user_id, event_id, booking_code) VALUES (?, ?, ?)",
      [user_id, event_id, bookingCode]
    );

    await connection.query(
      "UPDATE events SET remaining_tickets = remaining_tickets - 1 WHERE id = ?",
      [event_id]
    );

    await connection.commit();

    res.json({
      message: "Booking successful",
      bookingCode,
    });

  } catch (err) {
    await connection.rollback();
    res.status(400).json({ error: err.message });
  } finally {
    connection.release();
  }
};