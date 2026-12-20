import React, { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import "./styles/index.css";
import "./styles/header.css";
import "./styles/footer.css";
import "./styles/home.css";
import "./styles/about.css";
import "./styles/services.css";
import "./styles/dashboard.css";
import "./styles/login.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Login from "./components/Login";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Dashboard from "./pages/Dashboard";

function AppContent() {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("travizorhub_user");
      const token = localStorage.getItem("travizorhub_token");

      return savedUser && token ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const navigate = useNavigate();

  const handleLogin = (userData, token) => {
    localStorage.setItem("travizorhub_user", JSON.stringify(userData));
    localStorage.setItem("travizorhub_token", token);
    setUser(userData);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("travizorhub_user");
    localStorage.removeItem("travizorhub_token");
    setUser(null);
    navigate("/");
  };

  return (
    <div className="app-container">
      <Header user={user} onLogout={handleLogout} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <Login onAuthSuccess={handleLogin} />
              )
            }
          />

          <Route
            path="/dashboard"
            element={
              user ? (
                <Dashboard user={user} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}