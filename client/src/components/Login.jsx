import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Plane,
  Mail,
  Lock,
  UserRound,
  Eye,
  EyeOff,
  ArrowRight,
  Globe2,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Login({ onAuthSuccess }) {
  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (activeTab === "register") {
      if (registerData.password !== registerData.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      if (registerData.password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
      }
    }

    const endpoint =
      activeTab === "login"
        ? "/api/auth/login"
        : "/api/auth/register";

    const payload =
      activeTab === "login"
        ? loginData
        : {
            name: registerData.name,
            email: registerData.email,
            password: registerData.password,
          };

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed.");
      }

      if (!data.token || !data.user) {
        throw new Error("Invalid server response.");
      }

      setSuccess(
        activeTab === "login"
          ? "Login successful!"
          : "Account created successfully!"
      );

      onAuthSuccess(data.user, data.token);
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">

      <div className="auth-container">

        <div className="auth-left">

          <div className="auth-brand">
            <img src="/TravizorHub.png" alt="TravizorHub" />

            <h1>
              TRAVIZOR<span>HUB</span>
            </h1>

            <p>Journey Simplified !!</p>
          </div>

          <div className="auth-left-content">
            <span className="auth-small-label">
              YOUR JOURNEY STARTS HERE
            </span>

            <h2>
              Explore More.
              <br />
              <span>Worry Less.</span>
            </h2>

            <p>
              Discover destinations, plan smarter journeys,
              understand international regulations and travel
              confidently with your personal AI travel assistant.
            </p>

            <div className="auth-benefits">
              <div>
                <Globe2 size={19} />
                <span>Explore the world</span>
              </div>

              <div>
                <ShieldCheck size={19} />
                <span>Travel with confidence</span>
              </div>

              <div>
                <Plane size={19} />
                <span>Plan your perfect journey</span>
              </div>
            </div>
          </div>

          <span className="auth-left-bottom">
            YOUR WORLD. YOUR JOURNEY. YOUR WAY.
          </span>

        </div>

        <div className="auth-right">

          <div className="auth-form-wrapper">

            <div className="auth-tabs">
              <button
                className={activeTab === "register" ? "selected" : ""}
                onClick={() => {
                  setActiveTab("register");
                  setError("");
                  setSuccess("");
                }}
              >
                Register
              </button>

              <button
                className={activeTab === "login" ? "selected" : ""}
                onClick={() => {
                  setActiveTab("login");
                  setError("");
                  setSuccess("");
                }}
              >
                Login
              </button>
            </div>

            <div className="auth-heading">
              <h2>
                {activeTab === "login"
                  ? "Welcome Back!"
                  : "Create Account"}
              </h2>

              <p>
                {activeTab === "login"
                  ? "Sign in to continue your journey."
                  : "Join TravizorHub and start exploring."}
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {activeTab === "register" && (
                <div className="auth-input-group">
                  <label>Full Name</label>

                  <div className="auth-input">
                    <UserRound size={18} />

                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={registerData.name}
                      onChange={handleRegisterChange}
                      required
                      minLength={2}
                      autoComplete="name"
                    />
                  </div>
                </div>
              )}

              <div className="auth-input-group">
                <label>Email Address</label>

                <div className="auth-input">
                  <Mail size={18} />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={
                      activeTab === "login"
                        ? loginData.email
                        : registerData.email
                    }
                    onChange={
                      activeTab === "login"
                        ? handleLoginChange
                        : handleRegisterChange
                    }
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label>Password</label>

                <div className="auth-input">
                  <Lock size={18} />

                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={
                      activeTab === "login"
                        ? loginData.password
                        : registerData.password
                    }
                    onChange={
                      activeTab === "login"
                        ? handleLoginChange
                        : handleRegisterChange
                    }
                    required
                    autoComplete={
                      activeTab === "login"
                        ? "current-password"
                        : "new-password"
                    }
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              {activeTab === "register" && (
                <div className="auth-input-group">
                  <label>Confirm Password</label>

                  <div className="auth-input">
                    <Lock size={18} />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm your password"
                      value={registerData.confirmPassword}
                      onChange={handleRegisterChange}
                      required
                      autoComplete="new-password"
                    />
                  </div>
                </div>
              )}

              {error && (
                <p className="auth-message error-message">
                  {error}
                </p>
              )}

              {success && (
                <p className="auth-message success-message">
                  {success}
                </p>
              )}

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle className="loading-icon" size={18} />
                    Please wait...
                  </>
                ) : (
                  <>
                    {activeTab === "login"
                      ? "Login to Account"
                      : "Create Account"}

                    <ArrowRight size={18} />
                  </>
                )}
              </button>

            </form>

            <div className="auth-bottom-text">
              <p>
                {activeTab === "login"
                  ? "Don't have an account?"
                  : "Already have an account?"}

                <button
                  onClick={() => {
                    setActiveTab(
                      activeTab === "login" ? "register" : "login"
                    );
                    setError("");
                    setSuccess("");
                  }}
                >
                  {activeTab === "login" ? "Register" : "Login"}
                </button>
              </p>
            </div>

            <Link to="/" className="auth-home-link">
              Back to Home
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Login;