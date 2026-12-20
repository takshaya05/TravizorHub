import React from "react";
import {
  Target,
  Eye,
  Compass,
  Globe2,
  ShieldCheck,
  Heart,
} from "lucide-react";

function About() {
  return (
    <section className="about-page">

      <div className="section-container">

        <div className="about-heading">
          <span className="about-label">GET TO KNOW US</span>

          <h1 className="section-heading">
            About <span className="text-gradient">TravizorHub</span>
          </h1>

          <p className="section-subtitle">
            Making every journey simpler, smarter, safer and more meaningful.
          </p>
        </div>

        <div className="about-intro glass-card">

          <div className="about-logo">
            <img
              src="/TravizorHub.png"
              alt="TravizorHub Logo"
            />
          </div>

          <div className="about-intro-content">
            <h2>Travel Beyond Boundaries</h2>

            <p>
              TravizorHub is a smart travel assistance platform
              designed to simplify the complete travel experience.
              From journey planning and international regulations
              to AI-powered recommendations and personalized
              safety assistance, we bring essential travel tools
              together in one convenient platform.
            </p>
          </div>

        </div>

        <div className="about-cards">

          <div className="about-card glass-card">
            <div className="about-card-icon">
              <Target size={25} />
            </div>

            <h3>Our Mission</h3>

            <p>
              To make travel planning accessible, organized and
              stress-free through smart technology, reliable
              information and personalized assistance.
            </p>
          </div>

          <div className="about-card glass-card">
            <div className="about-card-icon">
              <Eye size={25} />
            </div>

            <h3>Our Vision</h3>

            <p>
              To create a connected travel ecosystem where
              travelers can explore the world confidently,
              responsibly and effortlessly.
            </p>
          </div>

        </div>

        <div className="about-values">

          <div>
            <Compass size={21} />
            <span>Smart Exploration</span>
          </div>

          <div>
            <Globe2 size={21} />
            <span>Global Accessibility</span>
          </div>

          <div>
            <ShieldCheck size={21} />
            <span>Traveler Safety</span>
          </div>

          <div>
            <Heart size={21} />
            <span>Personalized Experience</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;