require("dotenv").config();
const mongoose = require("mongoose");
const { connectDB } = require("./db");
const User = require("./models/User");
const Booking = require("./models/Booking");

async function checkDatabase() {
  try {
    await connectDB();
    console.log("\n--- Checking Database Contents ---");

    const users = await User.find({}).select("-password");
    console.log(`\nUsers (${users.length}):`);
    if (users.length === 0) {
      console.log("  No users registered yet.");
    } else {
      users.forEach((u, i) => {
        console.log(`  ${i + 1}. [ID: ${u._id}] Name: ${u.name} | Email: ${u.email}`);
      });
    }

    const bookings = await Booking.find({});
    console.log(`\nBookings (${bookings.length}):`);
    if (bookings.length === 0) {
      console.log("  No bookings recorded yet.");
    } else {
      bookings.forEach((b, i) => {
        console.log(`  ${i + 1}. [ID: ${b._id}] Car: ${b.carName} | User: ${b.userId} | Dates: ${b.pickup} to ${b.returnDate} | Total: ₹${b.totalPrice} | Status: ${b.status}`);
      });
    }

    console.log("\n----------------------------------\n");
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error("Check DB Error:", err);
    process.exit(1);
  }
}

checkDatabase();
