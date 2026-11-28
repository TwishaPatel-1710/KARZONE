import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { contactPageStyles as styles } from "../assets/dummyStyle";
import {
  FaMapMarkedAlt,
  FaPhone,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
  FaUser,
} from "react-icons/fa";
import { MessageSquare } from "lucide-react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [active, setActive] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="bg-gray-950 min-h-screen">
      <Navbar />

      <div className={styles.container}>
        <div className={styles.content}>
          {/* Header */}
          <div className={styles.titleContainer}>
            <h1 className={styles.title}>
              <MessageSquare className="mr-3 text-orange-400" />
              Contact Us
            </h1>
            <div className={styles.divider} />
            <p className={styles.subtitle}>
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className={styles.cardContainer}>
            {/* Info Card */}
            <div className={styles.infoCard}>
              <div className={styles.infoCardCircle1} />
              <div className={styles.infoCardCircle2} />

              <h3 className={styles.infoTitle}>
                <FaEnvelope className={styles.infoIcon} />
                Get In Touch
              </h3>

              <div className={styles.infoItemContainer}>
                {[
                  {
                    icon: FaMapMarkedAlt,
                    color: "bg-orange-500/20 text-orange-400",
                    label: "Address",
                    value: "123 Drive Avenue, Ayto City, CA 90201",
                  },
                  {
                    icon: FaPhone,
                    color: "bg-blue-500/20 text-blue-400",
                    label: "Phone",
                    value: "+91 1234567891",
                  },
                  {
                    icon: FaEnvelope,
                    color: "bg-purple-500/20 text-purple-400",
                    label: "Email",
                    value: "info@karzone.com",
                  },
                  {
                    icon: FaClock,
                    color: "bg-green-500/20 text-green-400",
                    label: "Hours",
                    value: "Mon–Sat: 9am – 7pm",
                  },
                ].map((item, i) => (
                  <div key={i} className={styles.infoItem}>
                    <div className={styles.iconContainer(item.color)}>
                      <item.icon />
                    </div>
                    <div>
                      <p className={styles.infoLabel}>{item.label}</p>
                      <p className={styles.infoValue}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.offerContainer}>
                <div className="flex items-center">
                  <FaWhatsapp className={styles.offerIcon} />
                  <p className={styles.offerTitle}>WhatsApp Support</p>
                </div>
                <p className={styles.offerText}>
                  Chat with us directly on WhatsApp for instant booking help.
                </p>
              </div>
            </div>

            {/* Form Card */}
            <div className={styles.formCard}>
              <div className={styles.formCircle1} />
              <div className={styles.formCircle2} />

              <h3 className={styles.formTitle}>
                <FaUser className="mr-2 text-orange-400" />
                Send a Message
              </h3>
              <p className={styles.formSubtitle}>Fill out the form and we'll get back to you shortly.</p>

              {submitted && (
                <div className="mt-3 p-3 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 text-sm text-center">
                  ✓ Message sent! We'll be in touch soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className={`${styles.form} mt-4`}>
                <div className={styles.formGrid}>
                  {/* Name */}
                  <div className={styles.inputContainer}>
                    <span className={styles.inputIcon}>
                      <FaUser className="text-xs" />
                    </span>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setActive("name")}
                      onBlur={() => setActive("")}
                      placeholder="Full Name"
                      required
                      className={styles.input(active === "name")}
                    />
                  </div>

                  {/* Email */}
                  <div className={styles.inputContainer}>
                    <span className={styles.inputIcon}>
                      <FaEnvelope className="text-xs" />
                    </span>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setActive("email")}
                      onBlur={() => setActive("")}
                      placeholder="Email Address"
                      required
                      className={styles.input(active === "email")}
                    />
                  </div>
                </div>

                <div className={styles.formGrid}>
                  {/* Phone */}
                  <div className={styles.inputContainer}>
                    <span className={styles.inputIcon}>
                      <FaPhone className="text-xs" />
                    </span>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      onFocus={() => setActive("phone")}
                      onBlur={() => setActive("")}
                      placeholder="Phone Number"
                      className={styles.input(active === "phone")}
                    />
                  </div>

                  {/* Subject */}
                  <div className={styles.inputContainer}>
                    <span className={styles.inputIcon}>
                      <MessageSquare className="w-3 h-3" />
                    </span>
                    <select
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      onFocus={() => setActive("subject")}
                      onBlur={() => setActive("")}
                      required
                      className={styles.select(active === "subject")}
                    >
                      <option value="" disabled>Select Subject</option>
                      <option value="booking">Booking Inquiry</option>
                      <option value="support">Customer Support</option>
                      <option value="fleet">Fleet Information</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className={styles.inputContainer}>
                  <span className={styles.textareaIcon}>
                    <MessageSquare className="w-3 h-3" />
                  </span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setActive("message")}
                    onBlur={() => setActive("")}
                    placeholder="Your message..."
                    rows={4}
                    required
                    className={styles.textarea(active === "message")}
                  />
                </div>

                <button type="submit" className={styles.submitButton}>
                  Send Message
                  <FaWhatsapp className={styles.whatsappIcon} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;