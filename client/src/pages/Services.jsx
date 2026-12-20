import React from "react";
import { Link } from "react-router-dom";
import {
  Plane,
  Scale,
  Bot,
  ShieldCheck,
  Wallet,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    id: 1,
    icon: Plane,
    title: "Smart Trip Planning",
    description:
      "Create personalized itineraries, explore destinations, organize activities and manage your travel schedule.",
    features: ["Trip Itineraries", "Destination Discovery", "Weather Updates"],
  },
  {
    id: 2,
    icon: Scale,
    title: "Country Laws & Regulations",
    description:
      "Understand international travel requirements, country-specific laws, customs, driving rules and visa guidelines.",
    features: ["Visa Information", "Driving Rules", "Travel Regulations"],
  },
  {
    id: 3,
    icon: Bot,
    title: "AI Travel Assistant",
    description:
      "Get intelligent travel suggestions, destination recommendations and personalized journey guidance.",
    features: ["AI Recommendations", "Travel Guidance", "Destination Matching"],
  },
  {
    id: 4,
    icon: ShieldCheck,
    title: "Travel Safety & Emergency",
    description:
      "Access emergency contacts, nearby medical facilities, safety information and important travel advisories.",
    features: ["Emergency Contacts", "Safety Information", "Travel Advisories"],
  },
  {
    id: 5,
    icon: Wallet,
    title: "Budget Management",
    description:
      "Plan travel budgets, record expenses, organize spending and monitor your journey costs.",
    features: ["Expense Tracking", "Budget Planning", "Cost Organization"],
  },
];

function Services() {
  return (
    <section className="services-page">

      <div className="section-container">

        <div className="services-heading">

          <span className="services-label">
            <Sparkles size={14} />
            WHAT WE OFFER
          </span>

          <h1 className="section-heading">
            Explore Our <span className="text-gradient">Services</span>
          </h1>

          <p className="section-subtitle">
            Everything you need to plan, explore and experience
            your journeys with confidence.
          </p>

        </div>

        <div className="services-grid">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div className="service-card glass-card" key={service.id}>

                <div className="service-card-top">

                  <div className="service-icon">
                    <Icon size={25} />
                  </div>

                  <span className="service-number">
                    0{service.id}
                  </span>

                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="service-features">
                  {service.features.map((feature) => (
                    <span key={feature}>
                      {feature}
                    </span>
                  ))}
                </div>

                <Link
                  to="/login"
                  className="service-link"
                >
                  Explore Service
                  <ArrowUpRight size={17} />
                </Link>

              </div>
            );
          })}

        </div>

        <div className="services-cta glass-card">

          <div>
            <h2>Ready to Simplify Your Journey?</h2>

            <p>
              Start planning smarter and discover a better way to travel.
            </p>
          </div>

          <Link to="/login" className="primary-btn">
            Get Started
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Services;