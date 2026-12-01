import React, { useState } from "react";
import "./GroupB.css";

const packages = [
  {
    name: "Birthday Edit",
    price: "₹4,999",
    type: "Birthday",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85",
    details: ["Balloon decoration", "Cake table setup", "Welcome decoration", "Photo corner"],
  },
  {
    name: "Forever & Always",
    price: "₹8,999",
    type: "Engagement",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    details: ["Floral backdrop", "Stage decoration", "Warm lighting", "Couple photo area"],
  },
  {
    name: "Wedding Bloom",
    price: "₹24,999",
    type: "Wedding",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85",
    details: ["Wedding stage", "Floral styling", "Entrance decoration", "Ambient lighting"],
  },
];

const gallery = [
  {
    title: "Elegant Wedding",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Birthday Celebration",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Floral Engagement",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Dreamy Event",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85",
  },
];

export default function GroupB({ onBook }) {
  const [activeTab, setActiveTab] = useState("packages");

  return (
    <section className="gb-section">
      <div className="gb-heading">
        <span className="gb-small-title">CELEBRIO COLLECTION</span>
        <h1>Make Every Moment Beautiful</h1>
        <p>Discover thoughtfully designed celebrations made just for you.</p>
      </div>

      <div className="gb-tabs">
        <button
          className={activeTab === "packages" ? "gb-active" : ""}
          onClick={() => setActiveTab("packages")}
        >
          Our Packages
        </button>

        <button
          className={activeTab === "gallery" ? "gb-active" : ""}
          onClick={() => setActiveTab("gallery")}
        >
          Event Gallery
        </button>
      </div>

      {activeTab === "packages" && (
        <div className="gb-grid">
          {packages.map((pkg) => (
            <div className="gb-card" key={pkg.name}>
              <img src={pkg.image} alt={pkg.name} />
              <div className="gb-card-content">
                <span className="gb-tag">{pkg.type}</span>
                <h2>{pkg.name}</h2>
                <h3>{pkg.price}</h3>

                <ul>
                  {pkg.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>

                <button
                  className="gb-book-btn"
                  onClick={() => onBook?.(pkg)}
                >
                  Book This Package
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "gallery" && (
        <div className="gb-gallery">
          {gallery.map((item) => (
            <div className="gb-gallery-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <div className="gb-gallery-label">{item.title}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}