import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginStyles as styles } from "../assets/dummyStyle";
import logo from "../assets/logocar.png";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
} from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (res.ok && data.token) {
        localStorage.setItem("authToken", data.token);
        if (data.user) {
          localStorage.setItem("user", JSON.stringify(data.user));
        }
        window.dispatchEvent(new Event("storage"));
        navigate("/");
      } else {
        setError(data.message || "Invalid email or password");
      }
    } catch (err) {
      setError("Server error. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.pageContainer}>
      
      {/* Background */}
      <div className={styles.animatedBackground.base}>
        <div className={styles.animatedBackground.orb1}></div>
        <div className={styles.animatedBackground.orb2}></div>
        <div className={styles.animatedBackground.orb3}></div>
      </div>

      {/* Back Button */}
      <Link to="/" className={styles.backButton}>
        <FaArrowLeft />
        <span>Home</span>
      </Link>

      <div className={styles.loginCard.container}>
        <div className={styles.loginCard.card}>

          {/* Logo */}
          <div className={styles.loginCard.headerContainer}>
            <img
              src={logo}
              alt="Karzone"
              className="h-16 mx-auto"
            />

            <h1 className={styles.loginCard.logoText}>
              KARZONE
            </h1>

            <h2 className={styles.loginCard.title}>
              Welcome Back
            </h2>

            <p className={styles.loginCard.subtitle}>
              Sign in to your account
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 rounded-lg text-center text-red-400 bg-red-500/10">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className={styles.form.container}
          >
            {/* Email */}
            <div className={styles.form.inputWrapper}>
              <span className={styles.form.inputIcon}>
                <FaEnvelope />
              </span>

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
                className={styles.form.input}
              />
            </div>

            {/* Password */}
            <div className={styles.form.inputWrapper}>
              <span className={styles.form.inputIcon}>
                <FaLock />
              </span>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
                className={styles.form.input}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className={styles.form.passwordToggle}
              >
                {showPassword ? (
                  <FaEyeSlash />
                ) : (
                  <FaEye />
                )}
              </button>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-sm text-orange-400 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className={styles.form.submitButton}
            >
              {loading
                ? "Signing In..."
                : "Sign In"}
            </button>
          </form>

          {/* Register */}
          <div className={styles.signupSection}>
            <p className={styles.signupText}>
              Don't have an account?
            </p>

            <Link
              to="/register"
              className={styles.signupButton}
            >
              Create Account
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;