import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  ShieldCheck,
  Globe2,
  MapPin,
  Plane,
  Sparkles,
} from "lucide-react";

function Home() {
  return (
    <section className="home-page">

      <div className="home-container">

        <div className="home-content">

          <div className="home-badge">
            <Sparkles size={15} />
            YOUR SMART TRAVEL COMPANION
          </div>

          <h1>
            Your Journey.
            <br />
            Your World.
            <br />
            <span className="text-gradient">
              Simplified.
            </span>
          </h1>

          <p className="home-description">
            Explore destinations, plan smarter trips, compare
            international regulations and travel confidently.
            Everything you need for a seamless journey,
            all in one place.
          </p>

          <div className="home-actions">
            <Link to="/login" className="primary-btn">
              Start Your Journey
              <ArrowRight size={18} />
            </Link>

            <Link to="/services" className="secondary-btn">
              Explore Services
            </Link>
          </div>

          <div className="home-highlights">

            <div>
              <Globe2 size={21} />
              <span>
                <strong>Explore</strong>
                <small>Destinations</small>
              </span>
            </div>

            <div>
              <Compass size={21} />
              <span>
                <strong>Plan</strong>
                <small>Smart Journeys</small>
              </span>
            </div>

            <div>
              <ShieldCheck size={21} />
              <span>
                <strong>Travel</strong>
                <small>Safely</small>
              </span>
            </div>

          </div>

        </div>

        <div className="home-visual">

          <div className="hero-glow"></div>

          <div className="hero-logo-wrapper">
            <img
              src="/TravizorHub.png"
              alt="TravizorHub Travel Logo"
              className="hero-logo"
            />
          </div>

          <div className="floating-card floating-card-one">
            <div className="floating-icon">
              <MapPin size={18} />
            </div>

            <div>
              <strong>Discover Places</strong>
              <small>Your next adventure awaits</small>
            </div>
          </div>

          <div className="floating-card floating-card-two">
            <div className="floating-icon">
              <ShieldCheck size={18} />
            </div>

            <div>
              <strong>Travel Smart</strong>
              <small>Safety at every step</small>
            </div>
          </div>

          <div className="floating-plane">
            <Plane size={29} />
          </div>

        </div>

      </div>

      <div className="home-bottom-text">
        DISCOVER · PLAN · EXPLORE · EXPERIENCE
      </div>

    </section>
  );
}

export default Home;