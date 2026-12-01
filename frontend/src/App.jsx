import { useState } from "react";
import "./App.css";

const packages = [
  { name: "Birthday Celebration", price: "₹5,000 onwards", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80" },
  { name: "Wedding Decoration", price: "₹25,000 onwards", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" },
  { name: "Baby Shower", price: "₹7,000 onwards", image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80" },
  { name: "Anniversary", price: "₹6,000 onwards", image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc8?auto=format&fit=crop&w=800&q=80" },
];

const gallery = [
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc8?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=800&q=80",
];

function App() {
  const [page, setPage] = useState("home");
  const [message, setMessage] = useState("");

  function go(name) {
    setPage(name);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // LOGIN AND REGISTER API CONNECTION
  async function handleAuth(e) {
    e.preventDefault();
    setMessage("");

    const form = new FormData(e.target);
    const data = Object.fromEntries(form.entries());

    const endpoint =
      page === "register"
        ? "http://localhost:8080/api/auth/register"
        : "http://localhost:8080/api/auth/login";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const text = await response.text();
      let result = {};

      try {
        result = text ? JSON.parse(text) : {};
      } catch {
        result = { message: text };
      }

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Login/Register failed."
        );
      }

      if (page === "register") {
        setMessage("Registration successful! You can now login.");
        e.target.reset();
      } else {
        setMessage("Login successful! Welcome to Celebrio.");
      }
    } catch (error) {
      setMessage(error.message || "Unable to connect to server.");
    }
  }

  function saveBooking(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const booking = Object.fromEntries(form.entries());
    booking.id = Date.now();
    booking.status = "Pending";
    booking.workStatus = "Not Started";

    const oldBookings = JSON.parse(localStorage.getItem("celebrioBookings") || "[]");
    localStorage.setItem("celebrioBookings", JSON.stringify([...oldBookings, booking]));

    setMessage("Your event request has been submitted successfully!");
    e.target.reset();
  }

  function getBookings() {
    return JSON.parse(localStorage.getItem("celebrioBookings") || "[]");
  }

  function updateBooking(id, changes) {
    const updated = getBookings().map((b) =>
      b.id === id ? { ...b, ...changes } : b
    );
    localStorage.setItem("celebrioBookings", JSON.stringify(updated));
    setMessage("Updated successfully!");
  }

  function deleteBooking(id) {
    const updated = getBookings().filter((b) => b.id !== id);
    localStorage.setItem("celebrioBookings", JSON.stringify(updated));
    setMessage("Booking removed.");
    setPage("mybookings");
  }

  function BookingForm({ custom = false }) {
    return (
      <form className="booking-form" onSubmit={saveBooking}>
        <div className="form-grid">
          <label>Full Name
            <input name="name" placeholder="Your name" required />
          </label>
          <label>Email Address
            <input name="email" type="email" placeholder="Your email" required />
          </label>
          <label>Phone Number
            <input name="phone" type="tel" placeholder="Your phone number" required />
          </label>
          <label>Event Type
            <select name="event" defaultValue="" required>
              <option value="" disabled>Select event</option>
              <option>Birthday</option>
              <option>Wedding</option>
              <option>Engagement</option>
              <option>Baby Shower</option>
              <option>Anniversary</option>
              <option>Other</option>
            </select>
          </label>
          <label>Event Date
            <input name="date" type="date" required min={new Date().toISOString().split("T")[0]} />
          </label>
          <label>Number of Guests
            <input name="guests" type="number" min="1" placeholder="Guest count" required />
          </label>
          <label>Budget
            <select name="budget" defaultValue="" required>
              <option value="" disabled>Select budget</option>
              <option>Below ₹5,000</option>
              <option>₹5,000 – ₹10,000</option>
              <option>₹10,000 – ₹25,000</option>
              <option>₹25,000 – ₹50,000</option>
              <option>Above ₹50,000</option>
            </select>
          </label>
          <label>Decoration Theme
            <input name="theme" placeholder="e.g. Floral, Royal, Pastel" />
          </label>
          <label className="full-width">Event Location
            <input name="location" placeholder="Enter event location" required />
          </label>
          <label className="full-width">Additional Details
            <textarea name="details" placeholder="Tell us about your decoration ideas..." rows="4" />
          </label>
        </div>
        <button className="primary-btn submit-btn" type="submit">
          Submit Event Request
        </button>
      </form>
    );
  }

  return (
    <div className="app">
      <header className="navbar">
        <button className="brand" onClick={() => go("home")}>
          <span className="brand-icon">✦</span> Celebrio
        </button>
        <nav>
          <button onClick={() => go("home")}>Home</button>
          <button onClick={() => go("packages")}>Celebrations</button>
          <button onClick={() => go("gallery")}>Gallery</button>
          <button onClick={() => go("build")}>Build Your Event</button>
          <button onClick={() => go("mybookings")}>My Bookings</button>
          <button onClick={() => go("admin")}>Admin</button>
          <button onClick={() => go("staff")}>Staff</button>
        </nav>
        <div className="nav-actions">
          <button className="login-btn" onClick={() => go("login")}>Login</button>
          <button className="primary-btn small-btn" onClick={() => go("register")}>Register</button>
        </div>
      </header>

      {page === "home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="eyebrow">MAKE EVERY MOMENT MAGICAL</p>
              <h1>Celebrations made<br /><span>beautiful.</span></h1>
              <p className="hero-text">
                We bring your special moments to life with beautiful decorations,
                thoughtful details, and unforgettable memories.
              </p>
              <div className="hero-buttons">
                <button className="primary-btn" onClick={() => go("packages")}>Explore Celebrations</button>
                <button className="outline-btn" onClick={() => go("booking")}>Book Your Event</button>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <p className="eyebrow">CELEBRATE WITH US</p>
              <h2>Every occasion, beautifully decorated</h2>
              <p>From intimate gatherings to grand celebrations, we make it special.</p>
            </div>
            <div className="cards">
              {packages.map((item) => (
                <div className="event-card" key={item.name}>
                  <img src={item.image} alt={item.name} />
                  <div className="event-card-content">
                    <h3>{item.name}</h3>
                    <p>{item.price}</p>
                    <button className="text-btn" onClick={() => go("booking")}>Book now →</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="center">
              <button className="outline-btn" onClick={() => go("packages")}>View All Celebrations</button>
            </div>
          </section>

          <section className="feature-section">
            <div className="feature-image"></div>
            <div className="feature-text">
              <p className="eyebrow">YOUR DREAM · OUR DESIGN</p>
              <h2>Make your event uniquely yours.</h2>
              <p>Choose your event, share your ideas, and let us create a beautiful setting for your celebration.</p>
              <button className="primary-btn" onClick={() => go("build")}>Build Your Event</button>
            </div>
          </section>
        </>
      )}

      {page === "packages" && (
        <section className="section page-section">
          <div className="section-heading">
            <p className="eyebrow">OUR SERVICES</p>
            <h2>Celebrations & Packages</h2>
            <p>Find the perfect decoration for your special day.</p>
          </div>
          <div className="cards">
            {packages.map((item) => (
              <div className="event-card" key={item.name}>
                <img src={item.image} alt={item.name} />
                <div className="event-card-content">
                  <h3>{item.name}</h3>
                  <p>{item.price}</p>
                  <button className="primary-btn" onClick={() => go("booking")}>Book This Package</button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === "gallery" && (
        <section className="section page-section">
          <div className="section-heading">
            <p className="eyebrow">OUR WORK</p>
            <h2>Celebrio Gallery</h2>
            <p>A little inspiration for your next celebration.</p>
          </div>
          <div className="gallery-grid">
            {gallery.map((img, i) => <img src={img} alt={`Event decoration ${i + 1}`} key={i} />)}
          </div>
        </section>
      )}

      {(page === "booking" || page === "build") && (
        <section className="section page-section form-page">
          <div className="section-heading">
            <p className="eyebrow">{page === "build" ? "DESIGN YOUR CELEBRATION" : "LET'S GET STARTED"}</p>
            <h2>{page === "build" ? "Build Your Event" : "Booking Request"}</h2>
            <p>Fill in the details below. We would love to help plan your event.</p>
          </div>
          {message && <div className="success-message">{message}</div>}
          <BookingForm custom={page === "build"} />
        </section>
      )}

      {/* STAFF PANEL */}
      {page === "staff" && (
        <section className="section page-section">
          <div className="section-heading">
            <p className="eyebrow">STAFF PANEL</p>
            <h2>Assigned Events</h2>
            <p>View events and update your work progress.</p>
          </div>

          {message && <div className="success-message">{message}</div>}

          {getBookings().length === 0 ? (
            <div className="empty-box">
              <h3>No events available</h3>
              <p>Event bookings will appear here after customers submit requests.</p>
            </div>
          ) : (
            <div className="booking-list">
              {getBookings().map((b) => (
                <div className="booking-card" key={b.id}>
                  <div>
                    <h3>{b.event}</h3>
                    <p><strong>Customer:</strong> {b.name}</p>
                    <p><strong>Event Date:</strong> {b.date}</p>
                    <p><strong>Location:</strong> {b.location}</p>
                    <p><strong>Booking Status:</strong> {b.status}</p>

                    <label>
                      Work Progress
                      <select
                        value={b.workStatus || "Not Started"}
                        onChange={(e) =>
                          updateBooking(b.id, { workStatus: e.target.value })
                        }
                      >
                        <option>Not Started</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ADMIN PANEL */}
      {page === "admin" && (
        <section className="section page-section">
          <div className="section-heading">
            <p className="eyebrow">ADMIN PANEL</p>
            <h2>Booking Management</h2>
            <p>Manage customer event bookings and update their status.</p>
          </div>

          {message && <div className="success-message">{message}</div>}

          {getBookings().length === 0 ? (
            <div className="empty-box">
              <h3>No bookings found</h3>
              <p>Customer bookings will appear here.</p>
            </div>
          ) : (
            <div className="booking-list">
              {getBookings().map((b) => (
                <div className="booking-card" key={b.id}>
                  <div>
                    <h3>{b.event}</h3>
                    <p><strong>Name:</strong> {b.name}</p>
                    <p><strong>Email:</strong> {b.email}</p>
                    <p><strong>Date:</strong> {b.date}</p>
                    <p><strong>Phone:</strong> {b.phone}</p>
                    <p><strong>Guests:</strong> {b.guests}</p>
                    <p><strong>Budget:</strong> {b.budget}</p>
                    <p><strong>Location:</strong> {b.location}</p>
                    <p><strong>Current Status:</strong> {b.status}</p>

                    <label>
                      Update Status
                      <select
                        value={b.status || "Pending"}
                        onChange={(e) =>
                          updateBooking(b.id, { status: e.target.value })
                        }
                      >
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>
                    </label>

                    <button
                      className="delete-btn"
                      onClick={() => {
                        if (window.confirm("Delete this booking?")) {
                          const updated = getBookings().filter((item) => item.id !== b.id);
                          localStorage.setItem("celebrioBookings", JSON.stringify(updated));
                          setMessage("Booking deleted.");
                        }
                      }}
                    >
                      Delete Booking
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {page === "mybookings" && (
        <section className="section page-section">
          <div className="section-heading">
            <p className="eyebrow">YOUR CELEBRATIONS</p>
            <h2>My Bookings</h2>
            <p>View your submitted event requests here.</p>
          </div>
          {message && <div className="success-message">{message}</div>}
          {getBookings().length === 0 ? (
            <div className="empty-box">
              <h3>No bookings yet</h3>
              <p>Your submitted event requests will appear here.</p>
              <button className="primary-btn" onClick={() => go("booking")}>Book an Event</button>
            </div>
          ) : (
            <div className="booking-list">
              {getBookings().map((b) => (
                <div className="booking-card" key={b.id}>
                  <div>
                    <h3>{b.event}</h3>
                    <p><strong>Name:</strong> {b.name}</p>
                    <p><strong>Date:</strong> {b.date}</p>
                    <p><strong>Guests:</strong> {b.guests}</p>
                    <p><strong>Budget:</strong> {b.budget}</p>
                    <p><strong>Location:</strong> {b.location}</p>
                    <p><strong>Status:</strong> <span className="status">{b.status}</span></p>
                  </div>
                  <button className="delete-btn" onClick={() => deleteBooking(b.id)}>Remove</button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* LOGIN & REGISTER */}
      {(page === "login" || page === "register") && (
        <section className="section page-section auth-page">
          <div className="auth-card">
            <p className="eyebrow">WELCOME TO CELEBRIO</p>
            <h2>{page === "login" ? "Login" : "Create Account"}</h2>
            <p>{page === "login" ? "Welcome back!" : "Join us to plan your celebrations."}</p>

            <form onSubmit={handleAuth}>
              {page === "register" && (
                <label>
                  Full Name
                  <input
                    name="name"
                    required
                    placeholder="Your name"
                  />
                </label>
              )}

              <label>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Your email"
                />
              </label>

              <label>
                Password
                <input
                  name="password"
                  type="password"
                  required
                  minLength="4"
                  placeholder="Your password"
                />
              </label>

              <button className="primary-btn submit-btn" type="submit">
                {page === "login" ? "Login" : "Register"}
              </button>
            </form>

            {message && <div className="success-message">{message}</div>}

            <p className="auth-switch">
              {page === "login" ? "Don't have an account? " : "Already have an account? "}
              <button className="text-btn" onClick={() => go(page === "login" ? "register" : "login")}>
                {page === "login" ? "Register" : "Login"}
              </button>
            </p>
          </div>
        </section>
      )}

      <footer className="footer">
        <div className="footer-top">
          <div>
            <button className="brand footer-brand" onClick={() => go("home")}>✦ Celebrio</button>
            <p>Making your special moments beautiful and unforgettable.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <button onClick={() => go("home")}>Home</button>
            <button onClick={() => go("packages")}>Celebrations</button>
            <button onClick={() => go("gallery")}>Gallery</button>
            <button onClick={() => go("booking")}>Booking</button>
            <button onClick={() => go("mybookings")}>My Bookings</button>
          </div>
        </div>
        <div className="footer-bottom">©️ 2026 Celebrio Event Decoration. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default App;