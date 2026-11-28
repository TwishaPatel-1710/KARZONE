import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaCar, FaCalendarAlt, FaRupeeSign, FaTrash } from "react-icons/fa";
import { CheckCircle, XCircle, Zap, Loader2 } from "lucide-react";

const statusConfig = {
  Confirmed: {
    label: "Confirmed",
    icon: CheckCircle,
    color: "text-green-400",
    bg: "bg-green-500/10 border-green-500/30",
  },
  Cancelled: {
    label: "Cancelled",
    icon: XCircle,
    color: "text-red-400",
    bg: "bg-red-500/10 border-red-500/30",
  },
};

const MyBookings = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("authToken");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    const token = localStorage.getItem("authToken");
    setLoading(true);
    setError("");

    fetch("http://localhost:5000/api/bookings/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (res.status === 401) {
          localStorage.removeItem("authToken");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }
        const data = await res.json();
        if (res.ok && Array.isArray(data)) {
          setBookings(data);
        } else {
          setBookings([]);
          if (data && data.message) setError(data.message);
        }
      })
      .catch((err) => {
        console.error("Fetch bookings error:", err);
        setError("Could not load bookings. Make sure the backend server is running.");
        setBookings([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [isLoggedIn, navigate]);

  const handleCancel = async (id) => {
    try {
      const token = localStorage.getItem("authToken");
      const res = await fetch(`http://localhost:5000/api/bookings/${id}/cancel`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b._id === id ? { ...b, status: "Cancelled" } : b))
        );
      }
    } catch (err) {
      console.error("Cancel booking error:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("authToken");
      const res = await fetch(`http://localhost:5000/api/bookings/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setBookings((prev) => prev.filter((b) => b._id !== id));
      }
    } catch (err) {
      console.error("Delete booking error:", err);
    }
  };

  const safeBookings = Array.isArray(bookings) ? bookings : [];

  const displayed =
    filterStatus === "All"
      ? safeBookings
      : safeBookings.filter((b) => b.status === filterStatus);

  const getDays = (pickup, ret) => {
    if (!pickup || !ret) return 1;
    const diff = new Date(ret) - new Date(pickup);
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  return (
    <div className="bg-gray-950 min-h-screen">
      <Navbar />

      <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-950 to-black overflow-hidden">
        <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-orange-500/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-72 h-72 rounded-full bg-sky-500/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 mb-4">
              <Zap className="w-4 h-4 text-amber-400 mr-2" />
              <span className="text-sm font-medium text-amber-400">Your Rentals</span>
            </div>
            <h1 className="text-4xl font-bold text-orange-400 mb-2">My Bookings</h1>
            <p className="text-gray-400">Track and manage all your car rental bookings.</p>
          </div>

          {error && (
            <div className="mb-6 max-w-md mx-auto p-3 text-center text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl text-sm">
              {error}
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8 max-w-sm mx-auto">
            {["Confirmed", "Cancelled"].map((s) => {
              const count = safeBookings.filter((b) => b.status === s).length;
              const cfg = statusConfig[s];
              return (
                <div key={s} className={`rounded-xl border p-4 text-center ${cfg.bg}`}>
                  <cfg.icon className={`w-5 h-5 mx-auto mb-1 ${cfg.color}`} />
                  <p className={`text-2xl font-bold ${cfg.color}`}>{count}</p>
                  <p className="text-gray-400 text-xs">{s}</p>
                </div>
              );
            })}
          </div>

          {/* Filter tabs */}
          <div className="flex gap-2 mb-6 flex-wrap justify-center sm:justify-start">
            {["All", "Confirmed", "Cancelled"].map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                  filterStatus === s
                    ? "bg-orange-500 border-orange-500 text-white"
                    : "bg-gray-800 border-gray-700 text-gray-400 hover:border-orange-500 hover:text-orange-400"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          {/* Loading state */}
          {loading ? (
            <div className="text-center py-20 text-gray-400 flex flex-col items-center">
              <Loader2 className="w-8 h-8 animate-spin text-orange-400 mb-3" />
              <p>Loading your bookings...</p>
            </div>
          ) : displayed.length === 0 ? (
            <div className="text-center py-24 text-gray-500">
              <FaCar className="mx-auto mb-4 text-5xl text-gray-700" />
              <p className="text-lg">No {filterStatus !== "All" ? filterStatus.toLowerCase() : ""} bookings found.</p>
              <button
                onClick={() => navigate("/cars")}
                className="mt-4 px-6 py-2 rounded-full bg-orange-500 text-white text-sm font-medium hover:bg-orange-600 transition"
              >
                Browse Cars
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {displayed.map((booking) => {
                const cfg = statusConfig[booking.status] || statusConfig["Confirmed"];
                const days = getDays(booking.pickup, booking.returnDate);
                return (
                  <div
                    key={booking._id}
                    className="bg-gray-800/60 backdrop-blur-sm border border-gray-700 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-orange-500/40 transition-all"
                  >
                    <div className="w-16 h-16 rounded-xl bg-gray-700 flex items-center justify-center shrink-0 overflow-hidden">
                      {booking.carImage ? (
                        <img
                          src={booking.carImage}
                          alt={booking.carName}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <FaCar className="text-orange-400 text-2xl" />
                      )}
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-white font-bold text-lg">{booking.carName}</h3>
                        {booking.carType && (
                          <span className="text-xs bg-gray-700 text-orange-400 px-2 py-0.5 rounded-full">
                            {booking.carType}
                          </span>
                        )}
                        {booking.customerName && (
                          <span className="text-xs text-gray-400">
                            Booked by: <span className="text-gray-300 font-medium">{booking.customerName}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-400 flex-wrap">
                        <span className="flex items-center gap-1">
                          <FaCalendarAlt className="text-orange-400" />
                          {booking.pickup} → {booking.returnDate}
                        </span>
                        <span className="text-gray-600">|</span>
                        <span>
                          {days} day{days > 1 ? "s" : ""}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-green-400 font-semibold">
                        <FaRupeeSign className="text-sm" />
                        {(booking.totalPrice || 0).toLocaleString()}
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border ${cfg.bg} ${cfg.color}`}
                      >
                        <cfg.icon className="w-3 h-3" />
                        {cfg.label}
                      </span>

                      <div className="flex gap-2">
                        {booking.status === "Confirmed" ? (
                          <button
                            onClick={() => handleCancel(booking._id)}
                            className="text-xs px-3 py-1 rounded-lg border border-red-500/40 text-red-400 hover:bg-red-500/10 transition"
                          >
                            Cancel
                          </button>
                        ) : (
                          <button
                            onClick={() => handleDelete(booking._id)}
                            className="text-xs px-3 py-1 rounded-lg border border-gray-600 text-gray-400 hover:bg-gray-700 transition flex items-center gap-1"
                          >
                            <FaTrash className="text-xs" /> Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {safeBookings.length > 0 && (
            <div className="mt-10 text-center">
              <p className="text-gray-500 text-sm mb-3">Want to book another car?</p>
              <button
                onClick={() => navigate("/cars")}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-medium text-sm hover:from-orange-400 hover:to-orange-500 transition"
              >
                Browse Fleet
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default MyBookings;
