const express = require("express");
const router = express.Router();
const controller = require("../controllers/eventController");

router.get("/", controller.getEvents);
router.post("/", controller.createEvent);
router.post("/:id/attendance", controller.markAttendance);

module.exports = router;