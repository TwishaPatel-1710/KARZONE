import React, { useState } from "react";
import { X, CalendarDays, User, Phone, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BookingPopup = ({ car, onClose }) => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", pickup: "", returnDate: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setError("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getDays = () => {
    if (!form.pickup || !form.returnDate) return 1;
    const diff = new Date(form.returnDate) - new Date(form.pickup);
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  const total = getDays() * (car?.price || 0);

  const handleProceedToPayment = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.pickup || !form.returnDate) {
      setError("Please fill in all booking details.");
      return;
    }
    if (new Date(form.returnDate) < new Date(form.pickup)) {
      setError("Return date must be on or after the pickup date.");
      return;
    }
    setError("");
    setStep(2);
  };

  const handlePayment = async () => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      setError("Please log in to book a car.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          carName: car.name,
          carType: car.type,
          carImage: car.image,
          customerName: form.name,
          customerPhone: form.phone,
          pickup: form.pickup,
          returnDate: form.returnDate,
          totalPrice: total,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setStep(3);
      } else {
        setError(data.message || "Failed to save booking. Please try again.");
      }
    } catch (err) {
      setError("Server connection error. Please make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
      <div className="w-full max-w-md bg-gray-900 rounded-2xl border border-gray-700 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="text-white font-bold text-lg">
            {step === 1 && "Booking Details"}
            {step === 2 && "Payment"}
            {step === 3 && "Booking Confirmed!"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1 — Booking Details */}
        {step === 1 && (
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-3 bg-gray-800 rounded-xl p-3">
              <img src={car.image} alt={car.name} className="w-16 h-12 object-cover rounded-lg" />
              <div>
                <p className="text-white font-semibold">{car.name}</p>
                <p className="text-orange-400 text-sm">{car.type}</p>
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center bg-red-500/10 p-2.5 rounded-lg border border-red-500/20">
                {error}
              </p>
            )}

            <div className="relative">
              <User className="absolute left-3 top-3 w-4 h-4 text-orange-400" />
              <input
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-800 text-white rounded-xl border border-gray-700 focus:outline-none focus:border-orange-500 text-sm"
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-3 top-3 w-4 h-4 text-orange-400" />
              <input
                name="phone"
                placeholder="Phone Number"
                value={form.phone}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-800 text-white rounded-xl border border-gray-700 focus:outline-none focus:border-orange-500 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <CalendarDays className="absolute left-3 top-3 w-4 h-4 text-orange-400" />
                <input
                  name="pickup"
                  type="date"
                  value={form.pickup}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full pl-10 pr-2 py-2.5 bg-gray-800 text-white rounded-xl border border-gray-700 focus:outline-none focus:border-orange-500 text-sm"
                />
              </div>
              <div className="relative">
                <CalendarDays className="absolute left-3 top-3 w-4 h-4 text-orange-400" />
                <input
                  name="returnDate"
                  type="date"
                  value={form.returnDate}
                  onChange={handleChange}
                  min={form.pickup || new Date().toISOString().split("T")[0]}
                  className="w-full pl-10 pr-2 py-2.5 bg-gray-800 text-white rounded-xl border border-gray-700 focus:outline-none focus:border-orange-500 text-sm"
                />
              </div>
            </div>

            {/* Price summary */}
            <div className="bg-gray-800 rounded-xl p-3 text-sm space-y-1">
              <div className="flex justify-between text-gray-400">
                <span>
                  ₹{car.price}/day × {getDays()} day(s)
                </span>
                <span>₹{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-white font-bold border-t border-gray-700 pt-1 mt-1">
                <span>Total</span>
                <span className="text-orange-400">₹{total.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handleProceedToPayment}
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition"
            >
              Proceed to Payment
            </button>
          </div>
        )}

        {/* Step 2 — Payment */}
        {step === 2 && (
          <div className="p-6 space-y-4">
            <p className="text-gray-400 text-sm text-center">Choose a payment method</p>

            {error && (
              <p className="text-red-400 text-sm text-center bg-red-500/10 p-2.5 rounded-lg border border-red-500/20">
                {error}
              </p>
            )}

            <div className="space-y-3">
              {["UPI / GPay / PhonePe", "Credit / Debit Card", "Net Banking", "Pay at Pickup"].map((method) => (
                <div
                  key={method}
                  className="flex items-center gap-3 bg-gray-800 rounded-xl px-4 py-3 border border-gray-700 hover:border-orange-500 cursor-pointer transition"
                >
                  <div className="w-3 h-3 rounded-full bg-orange-400" />
                  <span className="text-white text-sm">{method}</span>
                </div>
              ))}
            </div>

            <div className="bg-gray-800 rounded-xl p-3 text-sm flex justify-between text-white font-bold">
              <span>Amount to Pay</span>
              <span className="text-orange-400">₹{total.toLocaleString()}</span>
            </div>

            <button
              onClick={handlePayment}
              disabled={loading}
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition disabled:opacity-50"
            >
              {loading ? "Processing..." : `Pay ₹${total.toLocaleString()}`}
            </button>
            <button
              onClick={() => {
                setError("");
                setStep(1);
              }}
              className="w-full text-gray-400 text-sm hover:text-white transition"
            >
              ← Go Back
            </button>
          </div>
        )}

        {/* Step 3 — Confirmed */}
        {step === 3 && (
          <div className="p-8 flex flex-col items-center text-center space-y-4">
            <CheckCircle className="w-16 h-16 text-green-400" />
            <h3 className="text-white text-xl font-bold">Payment Successful!</h3>
            <p className="text-gray-400 text-sm">
              Your booking for <span className="text-orange-400 font-semibold">{car.name}</span> is confirmed.
              We'll send details to your phone shortly.
            </p>
            <div className="bg-gray-800 rounded-xl p-4 w-full text-sm space-y-1 text-left">
              <div className="flex justify-between text-gray-400">
                <span>Name</span>
                <span className="text-white">{form.name}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Pickup</span>
                <span className="text-white">{form.pickup}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Return</span>
                <span className="text-white">{form.returnDate}</span>
              </div>
              <div className="flex justify-between text-gray-400 border-t border-gray-700 pt-1 mt-1">
                <span>Total Paid</span>
                <span className="text-orange-400 font-bold">₹{total.toLocaleString()}</span>
              </div>
            </div>

            <div className="w-full space-y-2">
              <button
                onClick={() => {
                  onClose();
                  navigate("/mybooking");
                }}
                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition"
              >
                View My Bookings
              </button>
              <button
                onClick={onClose}
                className="w-full py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium rounded-xl transition text-sm"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingPopup;
