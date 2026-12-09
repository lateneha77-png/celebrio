import { useEffect, useState } from "react";
import "./App.css";

import AdminDashboard from "./AdminDashboard";
import StaffDashboard from "./StaffDashboard";

const packages = [
  {
    name: "Birthday Celebration",
    price: "₹5,000 onwards",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Wedding Decoration",
    price: "₹25,000 onwards",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Baby Shower",
    price: "₹7,000 onwards",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Anniversary",
    price: "₹6,000 onwards",
    image:"https://images.unsplash.com/photo-1759335514530-43ac3c515a72?auto=format&fit=crop&w=800&q=80",
  },
];


  const gallery = [
 "https://planwithyolo.com/wp-content/uploads/pwy/wedding-decor-pune-07-1280.webp",

   "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",

  "https://planwithyolo.com/wp-content/uploads/pwy/corporate-event-pune-08-973.webp",

  "https://planwithyolo.com/wp-content/uploads/pwy/birthday-decor-pune-02-720.webp",

  "https://planwithyolo.com/wp-content/uploads/pwy/birthday-decor-pune-03-720.webp",

  "https://planwithyolo.com/wp-content/uploads/pwy/haldi-mehendi-decor-pune-10-828.webp"
];


function App() {
  const [page, setPage] = useState("welcome");
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const [refresh, setRefresh] = useState(0);
  const [bookings, setBookings] = useState([]);

  const [customization, setCustomization] = useState(
    JSON.parse(localStorage.getItem("celebrioCustomization") || "null")
  );

  // Load bookings from the backend whenever the logged-in user changes
  // or a booking is refreshed.
  useEffect(() => {
    async function loadBookings() {
      if (!user) {
        setBookings([]);
        return;
      }

      try {
        const response = await fetch("your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com/api/bookings");

        if (!response.ok) {
          throw new Error(`Could not load bookings: ${response.status}`);
        }

        const data = await response.json();

        const normalizedBookings = Array.isArray(data)
          ? data.map((booking) => ({
              ...booking,
              date: booking.date || booking.eventDate || "",
              location: booking.location || booking.venue || "",
            }))
          : [];

        setBookings(normalizedBookings);
      } catch (error) {
        console.error("Booking loading error:", error);
        setMessage("Could not load bookings from the server.");
      }
    }

    loadBookings();
  }, [user, refresh]);

  function go(name) {
    if (!user && !["welcome", "login", "register", "teamLogin"].includes(name)) {
      setPage("welcome");
      setMessage("Please login first.");
      return;
    }

    setPage(name);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function logout() {
    setUser(null);
    setPage("welcome");
    setMessage("You have logged out successfully.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleAuth(e) {
    e.preventDefault();
    setMessage("");

    const form = new FormData(e.target);
    const data = Object.fromEntries(form.entries());

    // ADMIN TEAM LOGIN
    if (
      page === "teamLogin" &&
      data.account.trim().toLowerCase() === "admin@celebrio.com" &&
      data.password === "Admin@123"
    ) {
      setUser({
        id: "ADMIN001",
        name: "Admin",
        email: "admin@celebrio.com",
        role: "ADMIN",
      });

      setPage("admin");
      e.target.reset();
      return;
    }

    // STAFF TEAM LOGIN
    if (
      page === "teamLogin" &&
      data.account.trim().toUpperCase() === "ST001" &&
      data.password === "Staff@123"
    ) {
      setUser({
        id: "ST001",
        name: "Staff 001",
        email: "ST001",
        role: "STAFF",
      });

      setPage("staff");
      e.target.reset();
      return;
    }

    // CUSTOMER LOGIN / REGISTER
    if (page === "teamLogin") {
      setMessage("Invalid Team Login ID or password.");
      return;
    }

    const endpoint =
      page === "register"
        ? "your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com/api/auth/register"
        : "your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com/api/auth/login";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
        setMessage("Registration successful! Please login.");
        e.target.reset();
        setPage("login");
      } else {
        // ROLE-BASED LOGIN REDIRECTION
        const loggedUser = {
          id: result.id,
          name: result.name || data.email,
          email: result.email || data.email,
          role: (result.role || "CUSTOMER").toUpperCase(),
        };

        setUser(loggedUser);

        if (loggedUser.role === "ADMIN") {
          setPage("admin");
        } else if (loggedUser.role === "STAFF") {
          setPage("staff");
        } else {
          setPage("home");
        }

        e.target.reset();
      }
    } catch (error) {
      setMessage(error.message || "Unable to connect to server.");
    }
  }

  async function saveBooking(e) {
    e.preventDefault();

    if (!user) {
      go("login");
      return;
    }

    const form = new FormData(e.target);
    const booking = Object.fromEntries(form.entries());

    booking.customization = customization;
    booking.theme = customization?.theme || "";
    booking.colors = customization?.colors || "";
    booking.decorations = customization?.decorations || [];
    booking.ideas = customization?.ideas || "";

    booking.status = "Pending";
    booking.workStatus = "Not Started";
    booking.paymentStatus = "Unpaid";
    booking.assignedStaffEmail = "";
    booking.ownerEmail = user.email;

    try {
      // Match the backend Booking entity field names.
      const bookingPayload = {
        ...booking,
        eventDate: booking.date,
        venue: booking.location,
      };

      delete bookingPayload.date;
      delete bookingPayload.location;

      const response = await fetch("your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingPayload),
      });

      if (!response.ok) {
        throw new Error(`Booking save failed: ${response.status}`);
      }

      const savedBooking = await response.json();

      const bookingToStore = {
        ...booking,
        ...savedBooking,
        date: savedBooking.date || savedBooking.eventDate || booking.date,
        location:
          savedBooking.location || savedBooking.venue || booking.location,
      };

      setBookings((previous) => [...previous, bookingToStore]);

      localStorage.removeItem("celebrioCustomization");
      setCustomization(null);
      setRefresh((prev) => prev + 1);

      setMessage("Your event request has been submitted successfully!");
      e.target.reset();
    } catch (error) {
      console.error(error);
      setMessage("Booking could not be saved. Please try again.");
    }
  }

  function getBookings() {
    const role = user?.role?.toUpperCase();

    if (role === "ADMIN") return bookings;

    if (role === "STAFF") {
      return bookings.filter(
        (booking) =>
          (booking.assignedStaffEmail || "").toUpperCase() ===
          (user?.email || "").toUpperCase()
      );
    }

    return bookings.filter((booking) => booking.ownerEmail === user?.email);
  }

  async function updateBooking(id, changes) {
    try {
      const updatePayload = { ...changes };

      if (Object.prototype.hasOwnProperty.call(updatePayload, "date")) {
        updatePayload.eventDate = updatePayload.date;
        delete updatePayload.date;
      }

      if (Object.prototype.hasOwnProperty.call(updatePayload, "location")) {
        updatePayload.venue = updatePayload.location;
        delete updatePayload.location;
      }

      const response = await fetch(
        `your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com/api/bookings/${id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatePayload),
        }
      );

      if (!response.ok) {
        throw new Error(`Booking update failed: ${response.status}`);
      }

      const savedBooking = await response.json();

      const updatedBooking = {
        ...savedBooking,
        date: savedBooking.date || savedBooking.eventDate || "",
        location: savedBooking.location || savedBooking.venue || "",
      };

      setBookings((previous) =>
        previous.map((booking) =>
          booking.id === id ? { ...booking, ...updatedBooking } : booking
        )
      );

      setMessage("Updated successfully!");
    } catch (error) {
      console.error("Booking update error:", error);
      setMessage("Could not update booking. Please try again.");
    }
  }

  // CUSTOMER CANCELLATION
  // This updates the booking status instead of permanently deleting it.
  async function cancelBooking(id) {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com/api/bookings/${id}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: "Cancelled" }),
        }
      );

      if (!response.ok) {
        throw new Error(`Booking cancellation failed: ${response.status}`);
      }

      const responseText = await response.text();
      let savedBooking = {};

      try {
        savedBooking = responseText ? JSON.parse(responseText) : {};
      } catch {
        savedBooking = {};
      }

      setBookings((previous) =>
        previous.map((booking) =>
          booking.id === id
            ? {
                ...booking,
                ...savedBooking,
                status: "Cancelled",
                date:
                  savedBooking.date ||
                  savedBooking.eventDate ||
                  booking.date,
                location:
                  savedBooking.location ||
                  savedBooking.venue ||
                  booking.location,
              }
            : booking
        )
      );

      setMessage(
        "Your booking has been cancelled. The owner will retain the booking record."
      );
    } catch (error) {
      console.error("Booking cancellation error:", error);
      setMessage("Could not cancel booking. Please try again.");
    }
  }

  function BuildEventForm() {
    function saveCustomization(e) {
      e.preventDefault();

      const form = new FormData(e.target);

      const customEvent = {
        event: form.get("event"),
        theme: form.get("theme"),
        colors: form.get("colors"),
        decorations: form.getAll("decorations"),
        ideas: form.get("ideas"),
      };

      setCustomization(customEvent);

      localStorage.setItem(
        "celebrioCustomization",
        JSON.stringify(customEvent)
      );

      setPage("booking");
      setMessage("Customization saved! Please complete your booking.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
      <form className="booking-form" onSubmit={saveCustomization}>
        <div className="form-grid">
          <label>
            Event Type
            <select
              name="event"
              defaultValue={customization?.event || ""}
              required
            >
              <option value="" disabled>
                Select event
              </option>
              <option>Birthday</option>
              <option>Wedding</option>
              <option>Engagement</option>
              <option>Baby Shower</option>
              <option>Anniversary</option>
              <option>Other</option>
            </select>
          </label>

          <label>
            Decoration Theme
            <select
              name="theme"
              defaultValue={customization?.theme || ""}
              required
            >
              <option value="" disabled>
                Select theme
              </option>
              <option>Floral</option>
              <option>Royal</option>
              <option>Minimalist</option>
              <option>Luxury</option>
              <option>Pastel</option>
              <option>Traditional</option>
              <option>Modern</option>
              <option>Custom</option>
            </select>
          </label>

          <label className="full-width">
            Preferred Colours
            <input
              name="colors"
              defaultValue={customization?.colors || ""}
              placeholder="e.g. White, gold and pastel pink"
              required
            />
          </label>

          <div className="full-width">
            <label>Choose Decorations</label>

            <div className="decoration-options">
              {[
                "Balloon Decoration",
                "Flower Decoration",
                "Backdrop",
                "LED Lights",
                "Entrance Decoration",
                "Table Decoration",
              ].map((item) => (
                <label key={item}>
                  <input
                    type="checkbox"
                    name="decorations"
                    value={item}
                    defaultChecked={customization?.decorations?.includes(item)}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>

          <label className="full-width">
            Your Decoration Ideas
            <textarea
              name="ideas"
              defaultValue={customization?.ideas || ""}
              placeholder="Describe how you want your event to look..."
              rows="4"
            />
          </label>
        </div>

        <button className="primary-btn submit-btn" type="submit">
          Save Customization & Continue to Booking
        </button>
      </form>
    );
  }

  function BookingForm() {
    return (
      <form className="booking-form" onSubmit={saveBooking}>
        <h3>1. Your Event Customization</h3>

        {customization ? (
          <div className="booking-card">
            <p>
              <strong>Event:</strong> {customization.event}
            </p>
            <p>
              <strong>Theme:</strong> {customization.theme}
            </p>
            <p>
              <strong>Colours:</strong> {customization.colors}
            </p>
            <p>
              <strong>Decorations:</strong>{" "}
              {customization.decorations?.join(", ") || "None selected"}
            </p>
            <p>
              <strong>Your Ideas:</strong> {customization.ideas || "None"}
            </p>

            <button
              type="button"
              className="text-btn"
              onClick={() => go("build")}
            >
              Edit Customization
            </button>
          </div>
        ) : (
          <div className="empty-box">
            <p>You haven't customized your event yet.</p>
            <button
              type="button"
              className="outline-btn"
              onClick={() => go("build")}
            >
              Customize My Event
            </button>
          </div>
        )}

        <h3>2. Final Booking Details</h3>

        <div className="form-grid">
          <label>
            Full Name
            <input
              name="name"
              defaultValue={user?.name || ""}
              placeholder="Your name"
              required
            />
          </label>

          <label>
            Email Address
            <input
              name="email"
              type="email"
              defaultValue={user?.email || ""}
              placeholder="Your email"
              required
            />
          </label>

          <label>
            Phone Number
            <input
              name="phone"
              type="tel"
              placeholder="Your phone number"
              required
            />
          </label>

          <label>
            Event Type
            {customization ? (
              <>
                <input value={customization.event} readOnly />
                <input
                  type="hidden"
                  name="event"
                  value={customization.event}
                />
              </>
            ) : (
              <select name="event" defaultValue="" required>
                <option value="" disabled>
                  Select event
                </option>
                <option>Birthday</option>
                <option>Wedding</option>
                <option>Engagement</option>
                <option>Baby Shower</option>
                <option>Anniversary</option>
                <option>Other</option>
              </select>
            )}
          </label>

          <label>
            Event Date
            <input
              name="date"
              type="date"
              required
              min={new Date().toISOString().split("T")[0]}
            />
          </label>

          <label>
            Number of Guests
            <input
              name="guests"
              type="number"
              min="1"
              placeholder="Guest count"
              required
            />
          </label>

          <label>
            Budget
            <select name="budget" defaultValue="" required>
              <option value="" disabled>
                Select budget
              </option>
              <option>Below ₹5,000</option>
              <option>₹5,000 – ₹10,000</option>
              <option>₹10,000 – ₹25,000</option>
              <option>₹25,000 – ₹50,000</option>
              <option>Above ₹50,000</option>
            </select>
          </label>

          <label className="full-width">
            Event Location
            <input
              name="location"
              placeholder="Enter event location"
              required
            />
          </label>

          <label className="full-width">
            Additional Booking Information
            <textarea
              name="details"
              placeholder="Any final information..."
              rows="4"
            />
          </label>
        </div>

        <button className="primary-btn submit-btn" type="submit">
          Confirm Booking
        </button>
      </form>
    );
  }

  const isAdmin = user?.role?.toUpperCase() === "ADMIN";
  const isStaff = user?.role?.toUpperCase() === "STAFF";

  // Cancelled bookings are hidden only from the customer's active list.
  // Admin still receives all bookings through getBookings().
  const customerBookings = getBookings().filter(
    (booking) => (booking.status || "").toLowerCase() !== "cancelled"
  );

  return (
    <div className="app">
      <header className="navbar">
        <button
          className="brand"
          onClick={() => go(user ? "home" : "welcome")}
        >
          <span className="brand-icon">✦</span> Celebrio
        </button>

        {user && (
          <nav>
            {isAdmin ? (
              <button onClick={() => go("admin")}>Admin Dashboard</button>
            ) : isStaff ? (
              <button onClick={() => go("staff")}>Staff Dashboard</button>
            ) : (
              <>
                <button onClick={() => go("home")}>Home</button>
                <button onClick={() => go("packages")}>Celebrations</button>
                <button onClick={() => go("gallery")}>Gallery</button>
                <button onClick={() => go("build")}>Build Your Event</button>
                <button onClick={() => go("booking")}>Booking</button>
                <button onClick={() => go("mybookings")}>My Bookings</button>
              </>
            )}
          </nav>
        )}

        <div className="nav-actions">
          {!user ? (
            <>
              <button className="login-btn" onClick={() => go("login")}>
                Login
              </button>
              <button
                className="primary-btn small-btn"
                onClick={() => go("register")}
              >
                Register
              </button>
            </>
          ) : (
            <>
              <span>Hi, {user.name}</span>
              <button className="login-btn" onClick={logout}>
                Logout
              </button>
            </>
          )}
        </div>
      </header>

      {page === "welcome" && (
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow">WELCOME TO CELEBRIO</p>
            <h1>
              Let's make your
              <br />
              <span>moments magical.</span>
            </h1>
            <p className="hero-text">
              Beautiful event decorations, thoughtful details, and memories
              that last forever. Sign in to start planning your celebration.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => go("register")}
              >
                Get Started
              </button>
              <button
                className="outline-btn"
                onClick={() => go("login")}
              >
                Login
              </button>
            </div>

            {message && <div className="success-message">{message}</div>}
          </div>
        </section>
      )}

      {page === "home" && (
        <>
          <section className="hero">
            <div className="hero-content">
              <p className="eyebrow">MAKE EVERY MOMENT MAGICAL</p>
              <h1>
                Celebrations made
                <br />
                <span>beautiful.</span>
              </h1>
              <p className="hero-text">
                We bring your special moments to life with beautiful
                decorations, thoughtful details, and unforgettable memories.
              </p>

              <div className="hero-buttons">
                <button
                  className="primary-btn"
                  onClick={() => go("packages")}
                >
                  Explore Celebrations
                </button>
                <button
                  className="outline-btn"
                  onClick={() => go("booking")}
                >
                  Book Your Event
                </button>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <p className="eyebrow">CELEBRATE WITH US</p>
              <h2>Every occasion, beautifully decorated</h2>
              <p>
                From intimate gatherings to grand celebrations, we make it
                special.
              </p>
            </div>

            <div className="cards">
              {packages.map((item) => (
                <div className="event-card" key={item.name}>
                  <img src={item.image} alt={item.name} />
                  <div className="event-card-content">
                    <h3>{item.name}</h3>
                    <p>{item.price}</p>
                    <button
                      className="text-btn"
                      onClick={() => go("booking")}
                    >
                      Book now →
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="center">
              <button
                className="outline-btn"
                onClick={() => go("packages")}
              >
                View All Celebrations
              </button>
            </div>
          </section>

          <section className="feature-section">
            <div className="feature-image"></div>
            <div className="feature-text">
              <p className="eyebrow">YOUR DREAM · OUR DESIGN</p>
              <h2>Make your event uniquely yours.</h2>
              <p>
                Choose your event, share your ideas, and let us create a
                beautiful setting for your celebration.
              </p>
              <button
                className="primary-btn"
                onClick={() => go("build")}
              >
                Build Your Event
              </button>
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
                  <button
                    className="primary-btn"
                    onClick={() => go("booking")}
                  >
                    Book This Package
                  </button>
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
            {gallery.map((img, i) => (
              <img src={img} alt={`Event decoration ${i + 1}`} key={i} />
            ))}
          </div>
        </section>
      )}

      {page === "build" && (
        <section className="section page-section form-page build-event-background">
          <div className="section-heading">
            <p className="eyebrow">DESIGN YOUR CELEBRATION</p>
            <h2>Build Your Event</h2>
            <p>
              Customize your decoration, theme, colours and special ideas.
            </p>
          </div>

          {message && <div className="success-message">{message}</div>}
          <BuildEventForm />
        </section>
      )}

      {page === "booking" && (
        <section className="section page-section form-page booking-page">
          <div className="section-heading">
            <p className="eyebrow">FINAL BOOKING</p>
            <h2>Book Your Event</h2>
            <p>
              Review your customization and submit your final event booking
              request.
            </p>
          </div>

          {message && <div className="success-message">{message}</div>}
          <BookingForm />
        </section>
      )}

      {/* STAFF DASHBOARD */}
      {page === "staff" && isStaff && (
        <StaffDashboard
          bookings={getBookings()}
          user={user}
          updateBooking={updateBooking}
        />
      )}

      {/* ADMIN DASHBOARD */}
      {page === "admin" && isAdmin && (
        <AdminDashboard
          bookings={getBookings()}
          updateBooking={updateBooking}
        />
      )}

      {/* MY BOOKINGS */}
      {page === "mybookings" && (
        <section className="section page-section">
          <div className="section-heading">
            <p className="eyebrow">YOUR CELEBRATIONS</p>
            <h2>My Bookings</h2>
            <p>View your submitted event requests here.</p>
          </div>

          {message && <div className="success-message">{message}</div>}

          {customerBookings.length === 0 ? (
            <div className="empty-box">
              <h3>No bookings yet</h3>
              <p>Your submitted event requests will appear here.</p>
              <button
                className="primary-btn"
                onClick={() => go("booking")}
              >
                Book an Event
              </button>
            </div>
          ) : (
            <div className="booking-list">
              {customerBookings.map((b) => {
                const agreedAmount = Number(b.agreedAmount) || 0;
                const amountPaid = Number(b.amountPaid) || 0;
                const remainingBalance = Math.max(
                  0,
                  agreedAmount - amountPaid
                );

                return (
                  <div className="booking-card" key={b.id}>
                    <div>
                      <h3>{b.event}</h3>
                      <p>
                        <strong>Name:</strong> {b.name}
                      </p>
                      <p>
                        <strong>Date:</strong> {b.date}
                      </p>
                      <p>
                        <strong>Guests:</strong> {b.guests}
                      </p>
                      <p>
                        <strong>Budget:</strong> {b.budget}
                      </p>
                      <p>
                        <strong>Location:</strong> {b.location}
                      </p>

                      {b.customization && (
                        <>
                          <p>
                            <strong>Theme:</strong> {b.customization.theme}
                          </p>
                          <p>
                            <strong>Colours:</strong> {b.customization.colors}
                          </p>
                          <p>
                            <strong>Decorations:</strong>{" "}
                            {b.customization.decorations?.join(", ")}
                          </p>
                        </>
                      )}

                      <p>
                        <strong>Booking Status:</strong>{" "}
                        <span className="status">{b.status}</span>
                      </p>
                      <p>
                        <strong>Work Progress:</strong>{" "}
                        {b.workStatus || "Not Started"}
                      </p>

                      <div className="customer-payment-details">
                        <h4>Payment Details</h4>

                        {agreedAmount <= 0 ? (
                          <p>
                            Final event amount is waiting for Admin
                            confirmation.
                          </p>
                        ) : (
                          <>
                            <p>
                              <strong>Admin Approved Amount:</strong> ₹
                              {agreedAmount.toLocaleString("en-IN")}
                            </p>
                            <p>
                              <strong>Amount Paid:</strong> ₹
                              {amountPaid.toLocaleString("en-IN")}
                            </p>
                            <p>
                              <strong>Remaining Balance:</strong> ₹
                              {remainingBalance.toLocaleString("en-IN")}
                            </p>
                            <p>
                              <strong>Payment Status:</strong>{" "}
                              {b.paymentStatus || "Unpaid"}
                            </p>
                            <p>
                              <strong>Selected Payment Plan:</strong>{" "}
                              {b.paymentPlan || "Not selected"}
                            </p>

                            <div className="payment-actions">
                              <button
                                type="button"
                                disabled={remainingBalance <= 0}
                                onClick={() =>
                                  updateBooking(b.id, {
                                    paymentPlan: "Full Payment",
                                  })
                                }
                              >
                                Full Payment
                              </button>

                              <button
                                type="button"
                                disabled={remainingBalance <= 0}
                                onClick={() =>
                                  updateBooking(b.id, {
                                    paymentPlan: "Half / Advance Payment",
                                  })
                                }
                              >
                                50% Advance Payment
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  updateBooking(b.id, {
                                    paymentPlan: "Pay Later",
                                  })
                                }
                              >
                                Pay Later
                              </button>
                            </div>
                          </>
                        )}

                        <h4>Payment History</h4>

                        {(b.paymentHistory || []).length === 0 ? (
                          <p>No payments recorded yet.</p>
                        ) : (
                          (b.paymentHistory || []).map((payment, index) => (
                            <p key={payment.id || index}>
                              {payment.type || "Payment"}: ₹
                              {Number(payment.amount || 0).toLocaleString(
                                "en-IN"
                              )}
                              {payment.date ? ` - ${payment.date}` : ""}
                            </p>
                          ))
                        )}
                      </div>
                    </div>

                    <button
                      className="delete-btn"
                      onClick={() => cancelBooking(b.id)}
                    >
                      Cancel Booking
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* CUSTOMER LOGIN & REGISTER */}
      {(page === "login" || page === "register") && (
        <section className="section page-section auth-page">
          <div className="auth-card">
            <p className="eyebrow">WELCOME TO CELEBRIO</p>
            <h2>{page === "login" ? "Login" : "Create Account"}</h2>
            <p>
              {page === "login"
                ? "Welcome back!"
                : "Join us to plan your celebrations."}
            </p>

            <form onSubmit={handleAuth}>
              {page === "register" && (
                <label>
                  Full Name
                  <input name="name" required placeholder="Your name" />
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
              {page === "login"
                ? "Don't have an account? "
                : "Already have an account? "}
              <button
                className="text-btn"
                onClick={() =>
                  go(page === "login" ? "register" : "login")
                }
              >
                {page === "login" ? "Register" : "Login"}
              </button>
            </p>

            <button className="text-btn" onClick={() => go("welcome")}>
              ← Back to Welcome
            </button>
          </div>
        </section>
      )}

      {/* TEAM LOGIN - ADMIN & STAFF */}
      {page === "teamLogin" && (
        <section className="section page-section auth-page">
          <div className="auth-card">
            <p className="eyebrow">CELEBRIO TEAM</p>
            <h2>Team Login</h2>
            <p>Authorized Admin and Staff access.</p>

            <form onSubmit={handleAuth}>
              <label>
                Admin Email / Staff ID
                <input
                  name="account"
                  required
                  placeholder="Enter Admin email or Staff ID"
                />
              </label>

              <label>
                Password
                <input
                  name="password"
                  type="password"
                  required
                  placeholder="Enter password"
                />
              </label>

              <button className="primary-btn submit-btn" type="submit">
                Team Login
              </button>
            </form>

            {message && <div className="success-message">{message}</div>}

            <button className="text-btn" onClick={() => go("welcome")}>
              ← Back to Welcome
            </button>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <button
              className="brand footer-brand"
              onClick={() => go("home")}
            >
              ✦ Celebrio
            </button>
            <p>
              Making your special moments beautiful and unforgettable.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <button onClick={() => go("home")}>Home</button>
            <button onClick={() => go("packages")}>Celebrations</button>
            <button onClick={() => go("gallery")}>Gallery</button>
            <button onClick={() => go("booking")}>Booking</button>
            <button onClick={() => go("mybookings")}>My Bookings</button>
            <button onClick={() => go("teamLogin")}>Team Login</button>
          </div>
        </div>

        <div className="footer-bottom">
          ©️ 2026 Celebrio Event Decoration. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;