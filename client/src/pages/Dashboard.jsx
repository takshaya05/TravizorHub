import React, { useState } from "react";
import {
  UserRound,
  Plane,
  Scale,
  Bot,
  ShieldCheck,
  Wallet,
  CalendarDays,
  MapPin,
  Clock,
  ArrowUpRight,
  Compass,
  Settings,
  Sparkles,
} from "lucide-react";

const dashboardFeatures = [
  {
    id: 1,
    title: "Smart Trip Planner",
    description:
      "Create itineraries and organize your upcoming journeys.",
    icon: Plane,
    color: "teal",
    route: "planner",
  },
  {
    id: 2,
    title: "Country Laws & Regulations",
    description:
      "Explore international laws, visa rules and travel requirements.",
    icon: Scale,
    color: "orange",
    route: "country-laws",
  },
  {
    id: 3,
    title: "AI Travel Assistant",
    description:
      "Get personalized travel recommendations and smart guidance.",
    icon: Bot,
    color: "purple",
    route: "ai-assistant",
  },
  {
    id: 4,
    title: "Travel Safety & Emergency",
    description:
      "Find emergency information and important safety resources.",
    icon: ShieldCheck,
    color: "green",
    route: "travel-safety",
  },
  {
    id: 5,
    title: "Budget Management",
    description:
      "Track travel expenses and organize your trip budget.",
    icon: Wallet,
    color: "blue",
    route: "budget",
  },
];

function Dashboard({ user }) {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const firstName = user?.name?.split(" ")[0] || "Traveler";

  return (
    <section className="dashboard-page">

      <div className="dashboard-container">

        <div className="dashboard-welcome glass-card">

          <div className="dashboard-welcome-content">

            <span className="dashboard-welcome-label">
              <Sparkles size={14} />
              YOUR PERSONAL TRAVEL SPACE
            </span>

            <h1>
              Welcome back, <span>{firstName}!</span>
            </h1>

            <p>
              Ready for your next adventure? Let's make
              your journey extraordinary.
            </p>

            <div className="dashboard-date">
              <CalendarDays size={16} />
              {today}
            </div>

          </div>

          <div className="dashboard-welcome-icon">
            <img
              src="/TravizorHub.png"
              alt="TravizorHub"
            />
          </div>

        </div>

        <div className="dashboard-section-heading">
          <div>
            <h2>Explore Your Dashboard</h2>
            <p>Everything you need for a smarter journey.</p>
          </div>

          <span className="dashboard-status">
            <span></span>
            Ready to explore
          </span>
        </div>

        <div className="dashboard-grid">

          {dashboardFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <button
                key={feature.id}
                className={`dashboard-feature-card glass-card ${
                  selectedFeature === feature.id ? "selected-feature" : ""
                }`}
                onClick={() =>
                  setSelectedFeature(
                    selectedFeature === feature.id ? null : feature.id
                  )
                }
              >

                <div className="dashboard-feature-top">

                  <div className={`dashboard-feature-icon ${feature.color}`}>
                    <Icon size={24} />
                  </div>

                  <ArrowUpRight size={18} className="dashboard-arrow" />

                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <span className="dashboard-feature-action">
                  {selectedFeature === feature.id
                    ? "Selected"
                    : "Explore Feature"}
                  <ArrowUpRight size={14} />
                </span>

              </button>
            );
          })}

        </div>

        {selectedFeature && (
          <div className="dashboard-selection glass-card">
            <div>
              <Sparkles size={19} />
              <div>
                <strong>
                  {dashboardFeatures.find(
                    (feature) => feature.id === selectedFeature
                  )?.title}
                </strong>

                <p>
                  This feature is selected. Its dedicated workspace
                  can be opened from the dashboard as the next
                  development step.
                </p>
              </div>
            </div>

            <button onClick={() => setSelectedFeature(null)}>
              Close
            </button>
          </div>
        )}

        <div className="dashboard-bottom-grid">

          <div className="dashboard-info-card glass-card">

            <div className="dashboard-info-heading">
              <UserRound size={19} />
              <h3>Traveler Profile</h3>
            </div>

            <div className="dashboard-profile">

              <div className="dashboard-avatar">
                <UserRound size={27} />
              </div>

              <div>
                <h4>{user?.name || "Traveler"}</h4>
                <p>{user?.email || "No email available"}</p>
              </div>

            </div>

            <div className="dashboard-profile-detail">
              <span>
                <Settings size={15} />
                Account Status
              </span>

              <strong>Active</strong>
            </div>

          </div>

          <div className="dashboard-info-card glass-card">

            <div className="dashboard-info-heading">
              <Compass size={19} />
              <h3>Your Travel Space</h3>
            </div>

            <div className="dashboard-quick-info">

              <div>
                <MapPin size={18} />
                <span>Explore new destinations</span>
              </div>

              <div>
                <Clock size={18} />
                <span>Organize upcoming journeys</span>
              </div>

              <div>
                <ShieldCheck size={18} />
                <span>Stay informed and travel safely</span>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Dashboard;