import React, { useState } from "react";
import PaymentSection from "./PaymentSection";

const API_URL = "your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com";

// Elegant event photos - shared with Staff Dashboard
const EVENT_IMAGES = {
  birthday:
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85",

  wedding:
    "https://images.unsplash.com/photo-1745573673235-5f2cee3ff9a8?auto=format&fit=crop&w=1200&q=85",

  engagement:
    "https://images.unsplash.com/photo-1761963503451-e064fea6a2b5?auto=format&fit=crop&w=1200&q=85",

  baby:
    "https://images.unsplash.com/photo-1780586383058-1eee55e82904?auto=format&fit=crop&w=1200&q=85",

  anniversary:
    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85",

  corporate:
    "https://images.unsplash.com/photo-1768508948508-507b3ff10cd3?auto=format&fit=crop&w=1200&q=85",

  default:
    "https://images.unsplash.com/photo-1745573673235-5f2cee3ff9a8?auto=format&fit=crop&w=1200&q=85"
};

const getEventImage = event => {
  const name = String(event || "").toLowerCase();

  if (name.includes("birthday")) return EVENT_IMAGES.birthday;
  if (name.includes("wedding")) return EVENT_IMAGES.wedding;
  if (name.includes("engagement")) return EVENT_IMAGES.engagement;
  if (name.includes("baby")) return EVENT_IMAGES.baby;
  if (name.includes("anniversary")) return EVENT_IMAGES.anniversary;
  if (name.includes("corporate")) return EVENT_IMAGES.corporate;

  return EVENT_IMAGES.default;
};

const getPhotoUrl = photo => {
  if (!photo) return "";
  return photo.startsWith("http") ? photo : `${API_URL}${photo}`;
};

export default function AdminDashboard({ bookings = [], updateBooking }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [staff, setStaff] = useState({});

  const renderSetupPhotos = booking => {
    const photos = booking.setupPhotos || [];

    if (!photos.length) {
      return (
        <div className="staff-uploaded-photos">
          <strong>Staff Setup Photos</strong>
          <p>No photos uploaded yet.</p>
        </div>
      );
    }

    return (
      <div className="staff-uploaded-photos">
        <strong>Staff Uploaded Setup Photos ({photos.length})</strong>
        <div className="staff-photo-gallery admin-photo-gallery">
          {photos.map((photo, index) => {
            const photoUrl = getPhotoUrl(photo);

            return (
              <a
                href={photoUrl}
                target="_blank"
                rel="noreferrer"
                key={`${photo}-${index}`}
              >
                <img src={photoUrl} alt={`Event setup ${index + 1}`} />
              </a>
            );
          })}
        </div>
      </div>
    );
  };

  const handleAssignStaff = async booking => {
    const staffValue = (
      staff[booking.id] ?? booking.assignedStaffEmail ?? ""
    ).trim();

    if (!staffValue) {
      alert("Please enter Staff ID or Email");
      return;
    }

    if (!booking.id) {
      alert("Booking ID is missing");
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/staff/assignments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: Number(booking.id),
          staffEmail: staffValue,
          staffName: staffValue
        })
      });

      if (!response.ok) {
        const errorMessage = await response.text();
        throw new Error(errorMessage || "Staff assignment failed");
      }

      await updateBooking(booking.id, {
        assignedStaffEmail: staffValue,
        workStatus: "Not Started"
      });

      alert("Staff assigned successfully!");
    } catch (error) {
      console.error("Staff assignment error:", error);
      alert(error.message || "Could not assign staff");
    }
  };

  const total = bookings.length;
  const pending = bookings.filter(b => b.status === "Pending").length;
  const confirmed = bookings.filter(b => b.status === "Confirmed").length;
  const completed = bookings.filter(b => b.status === "Completed").length;
  const cancelled = bookings.filter(b => b.status === "Cancelled").length;

  const revenue = bookings.reduce(
    (sum, b) => sum + (Number(b.amountPaid) || 0),
    0
  );

  const customers = [
    ...new Set(bookings.map(b => b.email || b.name).filter(Boolean))
  ];

  const filtered = bookings.filter(b => {
    const matchesSearch =
      `${b.name || ""} ${b.event || ""} ${b.email || ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesStatus =
      filter === "All" || (b.status || "Pending") === filter;

    return matchesSearch && matchesStatus;
  });

  const tabs = [
    "Overview",
    "Bookings",
    "Customers",
    "Staff",
    "Payments",
    "Analysis"
  ];

  const stats = [
    ["📅", "Total Bookings", total, "stat-purple"],
    ["⏳", "Pending", pending, "stat-orange"],
    ["✅", "Confirmed", confirmed, "stat-blue"],
    ["🎉", "Completed", completed, "stat-green"],
    ["👥", "Customers", customers.length, "stat-pink"],
    ["💰", "Payments Received", `₹${revenue.toLocaleString("en-IN")}`, "stat-teal"]
  ];

  const heading = {
    Overview: "Dashboard Overview",
    Bookings: "Booking Management",
    Customers: "Customer Management",
    Staff: "Staff Management",
    Payments: "Payment Management",
    Analysis: "Business Analysis"
  };

  const statusData = [
    { label: "Pending", value: pending, color: "#e7a45c" },
    { label: "Confirmed", value: confirmed, color: "#79a9d8" },
    { label: "Completed", value: completed, color: "#75b994" },
    { label: "Cancelled", value: cancelled, color: "#d58c9d" }
  ];

  return (
    <main className="dashboard-page admin-panel">

      {/* Dashboard Heading */}

      <header className="dashboard-heading admin-heading">
        <div>
          <span className="dashboard-eyebrow">CELEBRIO MANAGEMENT</span>
          <h1>{heading[activeTab]}</h1>
          <p>Manage your events, customers and business activities.</p>
        </div>

        <div className="dashboard-date">
          📅 {new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
          })}
        </div>
      </header>

      {/* NEW LUXURY IVORY AND GOLD BANNER */}

      <section
        className="dashboard-photo-banner admin-photo-banner"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(255, 250, 243, 0.97) 0%,
              rgba(255, 250, 243, 0.88) 40%,
              rgba(255, 250, 243, 0.25) 100%
            ),
            url("${EVENT_IMAGES.wedding}")
          `
        }}
      >
        <div className="admin-banner-content">
          <span>THE ART OF CELEBRATION</span>

          <h2>
            Every detail creates
            <br />
            a beautiful memory.
          </h2>

          <p>
            Oversee bookings, coordinate your team
            and manage your business with ease.
          </p>

          <button
            className="banner-button"
            onClick={() => setActiveTab("Bookings")}
          >
            Manage Bookings →
          </button>
        </div>
      </section>

      {/* Dashboard Navigation */}

      <nav className="dashboard-tabs admin-dashboard-tabs">
        {tabs.map(tab => (
          <button
            key={tab}
            className={activeTab === tab ? "active-tab" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* Dashboard Statistics */}

      {(activeTab === "Overview" || activeTab === "Analysis") && (
        <section className="dashboard-stats">
          {stats.map(([icon, label, value, color]) => (
            <div className={`stat-card ${color}`} key={label}>
              <span className="stat-icon">{icon}</span>
              <p>{label}</p>
              <h2>{value}</h2>
              <small>Celebrio business overview</small>
            </div>
          ))}
        </section>
      )}

      {/* OVERVIEW */}

      {activeTab === "Overview" && (
        <>
          <section className="dashboard-section">
            <div className="section-title-row">
              <div>
                <span className="dashboard-eyebrow">LATEST ACTIVITY</span>
                <h2>Recent Bookings</h2>
                <p>Keep track of your latest customer requests.</p>
              </div>

              <button
                className="dashboard-action-btn"
                onClick={() => setActiveTab("Bookings")}
              >
                View All →
              </button>
            </div>

            {bookings.length === 0 ? (
              <div className="dashboard-empty">
                <h3>No bookings available</h3>
                <p>New customer bookings will appear here.</p>
              </div>
            ) : (
              <div className="admin-booking-grid">
                {bookings.slice(0, 4).map(b => (
                  <article
                    className="admin-booking-card recent-booking-card"
                    key={b.id}
                  >
                    <div
                      className="recent-card-image"
                      style={{
                        backgroundImage: `linear-gradient(0deg, rgba(35,25,22,.55), transparent), url("${getEventImage(b.event)}")`,
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                      }}
                    >
                      <span>BOOKING #{b.id}</span>
                    </div>

                    <div className="admin-card-content">
                      <span className="booking-id">CUSTOMER REQUEST</span>
                      <h3>{b.event} - {b.name}</h3>
                      <p>📅 {b.eventDate || b.date || "Not provided"}</p>
                      <p>📍 {b.venue || b.location || "Not provided"}</p>
                      <span className="booking-status">{b.status || "Pending"}</span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="dashboard-section">
            <div className="section-title-row">
              <div>
                <span className="dashboard-eyebrow">BOOKING STATUS</span>
                <h2>Booking Summary</h2>
              </div>
            </div>

            <div className="summary-status-grid">
              <div><span>Pending</span><strong>{pending}</strong></div>
              <div><span>Confirmed</span><strong>{confirmed}</strong></div>
              <div><span>Completed</span><strong>{completed}</strong></div>
              <div><span>Cancelled</span><strong>{cancelled}</strong></div>
            </div>
          </section>
        </>
      )}

      {/* BOOKINGS */}

      {activeTab === "Bookings" && (
        <section className="dashboard-section">
          <div className="section-title-row">
            <div>
              <span className="dashboard-eyebrow">CUSTOMER REQUESTS</span>
              <h2>All Bookings ({filtered.length})</h2>
              <p>Search, filter and manage customer bookings.</p>
            </div>

            <button
              className="dashboard-action-btn"
              onClick={() => window.print()}
            >
              Print Bookings
            </button>
          </div>

          <div className="dashboard-toolbar">
            <input
              placeholder="Search customer or event..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select value={filter} onChange={e => setFilter(e.target.value)}>
              {["All", "Pending", "Confirmed", "Completed", "Cancelled"].map(s => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="dashboard-empty">
              <h3>No matching bookings</h3>
              <p>Try changing your search or status filter.</p>
            </div>
          ) : (
            <div className="admin-booking-grid">
              {filtered.map(b => (
                <article className="admin-booking-card" key={b.id}>
                  <div
                    className="admin-card-cover"
                    style={{
                      backgroundImage: `linear-gradient(90deg, rgba(35,25,22,.72), rgba(35,25,22,.12)), url("${getEventImage(b.event)}")`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }}
                  >
                    <span>CELEBRIO BOOKING #{b.id}</span>
                    <h3>{b.event || "Event"} Celebration</h3>
                  </div>

                  <div className="admin-card-content">
                    <div className="admin-card-title-row">
                      <div>
                        <span className="booking-id">CUSTOMER DETAILS</span>
                        <h3>{b.name}</h3>
                      </div>

                      <span className="booking-status">{b.status || "Pending"}</span>
                    </div>

                    <div className="booking-details-grid">
                      <div><small>Event Date</small><strong>{b.eventDate || b.date || "Not provided"}</strong></div>
                      <div><small>Venue</small><strong>{b.venue || b.location || "Not provided"}</strong></div>
                      <div><small>Guests</small><strong>{b.guests || "Not provided"}</strong></div>
                      <div><small>Budget</small><strong>₹{b.budget || "Not provided"}</strong></div>
                      <div><small>Theme</small><strong>{b.theme || "Not selected"}</strong></div>
                      <div><small>Colours</small><strong>{b.colors || "Not selected"}</strong></div>
                    </div>

                    <label className="dashboard-field">
                      Booking Status
                      <select
                        value={b.status || "Pending"}
                        onChange={e => updateBooking(b.id, { status: e.target.value })}
                      >
                        {["Pending", "Confirmed", "Completed", "Cancelled"].map(s => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>

                    <label className="dashboard-field">
                      Assign Staff ID or Email
                      <input
                        value={staff[b.id] ?? b.assignedStaffEmail ?? ""}
                        onChange={e =>
                          setStaff({ ...staff, [b.id]: e.target.value })
                        }
                        placeholder="Enter staff ID or email"
                      />
                    </label>

                    <button
                      className="dashboard-action-btn full-width-btn"
                      onClick={() => handleAssignStaff(b)}
                    >
                      Assign Staff
                    </button>

                    <div className="staff-management-info">
                      <p><strong>Assigned Staff:</strong> {b.assignedStaffEmail || "Not assigned"}</p>
                      <p><strong>Work Progress:</strong> {b.workStatus || "Not Started"}</p>
                      <p><strong>Staff Update:</strong> {b.staffUpdate || "No update yet"}</p>
                    </div>

                    {renderSetupPhotos(b)}

                    <PaymentSection booking={b} updateBooking={updateBooking} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* CUSTOMERS */}

      {activeTab === "Customers" && (
        <section className="dashboard-section">
          <div className="section-title-row">
            <div>
              <span className="dashboard-eyebrow">CUSTOMER DIRECTORY</span>
              <h2>Customer Details</h2>
              <p>Customer information from your bookings.</p>
            </div>

            <span className="count-pill">{customers.length} Customers</span>
          </div>

          <div className="admin-booking-grid">
            {bookings.map(b => (
              <article className="admin-booking-card customer-card" key={b.id}>
                <div className="customer-card-icon">♙</div>

                <div className="admin-card-content">
                  <h3>{b.name}</h3>
                  <p><strong>Email:</strong> {b.email || "Not provided"}</p>
                  <p><strong>Phone:</strong> {b.phone || "Not provided"}</p>
                  <p><strong>Event:</strong> {b.event}</p>
                  <p><strong>Budget:</strong> ₹{b.budget}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* STAFF */}

      {activeTab === "Staff" && (
        <section className="dashboard-section">
          <div className="section-title-row">
            <div>
              <span className="dashboard-eyebrow">TEAM COORDINATION</span>
              <h2>Staff Assignments</h2>
              <p>Track assigned staff and their event progress.</p>
            </div>
          </div>

          <div className="admin-booking-grid">
            {bookings.map(b => (
              <article className="admin-booking-card" key={b.id}>
                <div
                  className="admin-card-cover staff-admin-cover"
                  style={{
                    backgroundImage: `linear-gradient(90deg, rgba(35,25,22,.72), rgba(35,25,22,.12)), url("${getEventImage(b.event)}")`,
                    backgroundSize: "cover",
                    backgroundPosition: "center"
                  }}
                >
                  <span>TEAM WORKSPACE</span>
                  <h3>{b.event} - {b.name}</h3>
                </div>

                <div className="admin-card-content">
                  <div className="booking-details-grid">
                    <div><small>Event Date</small><strong>{b.eventDate || b.date || "Not provided"}</strong></div>
                    <div><small>Venue</small><strong>{b.venue || b.location || "Not provided"}</strong></div>
                    <div><small>Assigned Staff</small><strong>{b.assignedStaffEmail || "Not assigned"}</strong></div>
                    <div><small>Work Progress</small><strong>{b.workStatus || "Not Started"}</strong></div>
                  </div>

                  <div className="staff-management-info">
                    <p><strong>Staff Update:</strong> {b.staffUpdate || "No update yet"}</p>
                  </div>

                  <div className="checklist-heading">
                    <strong>Completed Tasks</strong>
                    <span>{(b.completedTasks || []).length}/7</span>
                  </div>

                  <div className="staff-checklist">
                    {(b.completedTasks || []).map(task => (
                      <p key={task}>✓ {task}</p>
                    ))}
                  </div>

                  {renderSetupPhotos(b)}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* PAYMENTS */}

      {activeTab === "Payments" && (
        <section className="dashboard-section">
          <div className="section-title-row">
            <div>
              <span className="dashboard-eyebrow">FINANCIAL RECORDS</span>
              <h2>Payment Records</h2>
              <p>Review agreed amounts, received payments and balances.</p>
            </div>
          </div>

          <div className="admin-booking-grid">
            {bookings.map(b => {
              const agreedAmount = Number(b.agreedAmount) || 0;
              const amountPaid = Number(b.amountPaid) || 0;
              const balance = Math.max(0, agreedAmount - amountPaid);

              return (
                <article className="admin-booking-card" key={b.id}>
                  <div className="payment-card-top">
                    <span>PAYMENT OVERVIEW</span>
                    <strong>{b.paymentStatus || "Unpaid"}</strong>
                  </div>

                  <div className="admin-card-content">
                    <h3>{b.name} - {b.event}</h3>

                    <div className="payment-amount-grid">
                      <div><small>Agreed Amount</small><strong>{agreedAmount > 0 ? `₹${agreedAmount.toLocaleString("en-IN")}` : "Not set"}</strong></div>
                      <div><small>Received</small><strong>₹{amountPaid.toLocaleString("en-IN")}</strong></div>
                      <div><small>Balance</small><strong>₹{balance.toLocaleString("en-IN")}</strong></div>
                    </div>

                    <p>Total Budget: {b.budget || "Not provided"}</p>
                    <p>Customer Payment Plan: {b.paymentPlan || "Not selected"}</p>
                    <p>Status: {b.paymentStatus || "Unpaid"}</p>

                    <PaymentSection booking={b} updateBooking={updateBooking} />
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* ANALYSIS */}

      {activeTab === "Analysis" && (
        <section className="dashboard-section">
          <div className="section-title-row">
            <div>
              <span className="dashboard-eyebrow">BUSINESS INSIGHTS</span>
              <h2>Business Analysis</h2>
              <p>A quick view of booking performance and finances.</p>
            </div>
          </div>

          <div className="analysis-grid">
            <article className="admin-booking-card analysis-card">
              <h3>Booking Performance</h3>

              {statusData.map((item, index) => (
                <div className={`analysis-row chart-row chart-row-${index + 1}`} key={item.label}>
                  <div className="analysis-label">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>

                  <div className="progress-track chart-track">
                    <div
                      className="progress-fill chart-bar"
                      style={{
                        width: `${total ? (item.value / total) * 100 : 0}%`,
                        background: item.color
                      }}
                    />
                  </div>
                </div>
              ))}

              <p className="analysis-footnote">
                Showing the current status of all {total} bookings.
              </p>
            </article>

            <article className="admin-booking-card analysis-card financial-analysis">
              <h3>Financial Analysis</h3>

              <div className="financial-total">
                <span>Total Expected Budget</span>
                <strong>₹{bookings.reduce((s, b) => s + (Number(b.budget) || 0), 0).toLocaleString("en-IN")}</strong>
              </div>

              <div className="financial-total">
                <span>Total Received</span>
                <strong>₹{revenue.toLocaleString("en-IN")}</strong>
              </div>

              <div className="financial-total">
                <span>Outstanding Balance</span>
                <strong>₹{bookings.reduce(
                  (s, b) => s + Math.max(
                    0,
                    (Number(b.budget) || 0) - (Number(b.amountPaid) || 0)
                  ),
                  0
                ).toLocaleString("en-IN")}</strong>
              </div>
            </article>
          </div>

          <button
            className="dashboard-action-btn"
            onClick={() => window.print()}
          >
            🖨️ Print Analysis Report
          </button>
        </section>
      )}

    </main>
  );
}