const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    customerName: { type: String, default: "" },
    customerPhone: { type: String, default: "" },
    carName: { type: String, required: true },
    carType: { type: String, default: "" },
    carImage: { type: String, default: "" },
    pickup: { type: String, required: true },
    returnDate: { type: String, required: true },
    totalPrice: { type: Number, required: true },
    status: { type: String, default: "Confirmed", enum: ["Confirmed", "Cancelled"] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", BookingSchema);
