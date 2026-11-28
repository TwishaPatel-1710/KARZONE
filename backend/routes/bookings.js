const router = require("express").Router();
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Booking = require("../models/Booking");

const SECRET = process.env.JWT_SECRET || "mysecretkey123";

// Middleware to verify token
function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

// POST /api/bookings - create a new booking
router.post("/", auth, async (req, res) => {
  try {
    const {
      carName,
      carType,
      carImage,
      customerName,
      customerPhone,
      pickup,
      returnDate,
      totalPrice,
    } = req.body;

    if (!carName || !pickup || !returnDate || totalPrice === undefined) {
      return res.status(400).json({
        message: "Missing required booking fields (carName, pickup, returnDate, totalPrice)",
      });
    }

    const booking = await Booking.create({
      userId: req.user.id,
      customerName: customerName || "",
      customerPhone: customerPhone || "",
      carName,
      carType: carType || "",
      carImage: carImage || "",
      pickup,
      returnDate,
      totalPrice: Number(totalPrice) || 0,
      status: "Confirmed",
    });

    res.status(201).json(booking);
  } catch (err) {
    console.error("Create Booking Error:", err);
    res.status(500).json({ message: "Server error creating booking" });
  }
});

// GET /api/bookings/me - get all bookings for current user
router.get("/me", auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    console.error("Get Bookings Error:", err);
    res.status(500).json({ message: "Server error retrieving bookings" });
  }
});

// PATCH /api/bookings/:id/cancel - cancel a booking
router.patch("/:id/cancel", auth, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid booking ID" });
    }

    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { status: "Cancelled" },
      { returnDocument: "after" }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found or not authorized" });
    }

    res.json(booking);
  } catch (err) {
    console.error("Cancel Booking Error:", err);
    res.status(500).json({ message: "Error cancelling booking" });
  }
});

// DELETE /api/bookings/:id - delete a booking
router.delete("/:id", auth, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid booking ID" });
    }

    const booking = await Booking.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found or not authorized" });
    }

    res.json({ message: "Booking deleted successfully", id: req.params.id });
  } catch (err) {
    console.error("Delete Booking Error:", err);
    res.status(500).json({ message: "Error deleting booking" });
  }
});

module.exports = router;
