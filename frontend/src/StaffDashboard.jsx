import React, { useState } from "react";

const API_URL = "your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com";

const tasks = [
  "Stage Decoration",
  "Flowers",
  "Lights",
  "Balloons",
  "Backdrop",
  "Entrance Decoration",
  "Table Decoration"
];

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

export default function StaffDashboard({
  bookings = [],
  user,
  updateBooking
}) {
  const [activeTab, setActiveTab] = useState("Overview");
  const [uploading, setUploading] = useState({});
  const [uploadMessages, setUploadMessages] = useState({});
  const [localPhotos, setLocalPhotos] = useState({});

  const staffId = user?.email || user?.id || "";

  const staffIdentifiers = [user?.email, user?.id]
    .filter(Boolean)
    .map(value => String(value).trim().toLowerCase());

  const assignedBookings = bookings.filter(booking =>
    staffIdentifiers.includes(
      String(booking.assignedStaffEmail || "").trim().toLowerCase()
    )
  );

  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");

  const todayEvents = assignedBookings.filter(
    b => (b.eventDate || b.date || "") === today
  ).length;

  const completed = assignedBookings.filter(
    b => b.workStatus === "Completed"
  ).length;

  const inProgress = assignedBookings.filter(
    b => b.workStatus === "In Progress"
  ).length;

  const changeBooking = (id, changes) => {
    updateBooking?.(id, changes);
  };

  const updateTask = (booking, task, checked) => {
    const completedTasks = booking.completedTasks || [];

    const nextTasks = checked
      ? [...completedTasks.filter(item => item !== task), task]
      : completedTasks.filter(item => item !== task);

    changeBooking(booking.id, {
      completedTasks: nextTasks,
      workStatus:
        nextTasks.length === tasks.length
          ? "Completed"
          : nextTasks.length > 0
            ? "In Progress"
            : "Not Started"
    });
  };

  const handlePhotoUpload = async (booking, files) => {
    if (!files || files.length === 0) return;

    setUploading(prev => ({ ...prev, [booking.id]: true }));

    setUploadMessages(prev => ({
      ...prev,
      [booking.id]: "Uploading photos..."
    }));

    try {
      let savedPhotos = [
        ...(localPhotos[booking.id] || booking.setupPhotos || [])
      ];

      for (const file of files) {
        if (!file.type.startsWith("image/")) {
          throw new Error("Please select an image file.");
        }

        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch(
          `${API_URL}/api/bookings/${booking.id}/photos`,
          { method: "POST", body: formData }
        );

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || "Photo upload failed.");
        }

        const savedBooking = await response.json();

        if (!Array.isArray(savedBooking.setupPhotos)) {
          throw new Error(
            "Photo was not saved correctly. Please try again."
          );
        }

        savedPhotos = savedBooking.setupPhotos;

        setLocalPhotos(prev => ({
          ...prev,
          [booking.id]: [...savedPhotos]
        }));
      }

      setUploadMessages(prev => ({
        ...prev,
        [booking.id]: "Photos uploaded successfully!"
      }));

    } catch (error) {
      setUploadMessages(prev => ({
        ...prev,
        [booking.id]: error.message || "Photo upload failed."
      }));

    } finally {
      setUploading(prev => ({ ...prev, [booking.id]: false }));
    }
  };

  const completionPercentage = assignedBookings.length
    ? Math.round((completed / assignedBookings.length) * 100)
    : 0;

  return (
    <main className="dashboard-page staff-panel">

      {/* STAFF HEADER */}

      <header className="dashboard-heading staff-heading">
        <div>
          <span className="dashboard-eyebrow">
            CELEBRIO TEAM PORTAL
          </span>

          <h1>Staff Dashboard</h1>

          <p>
            Welcome, {user?.name || staffId || "Staff"}.
            Manage your assigned event work.
          </p>

          <span className="staff-id-label">
            Staff Login: {staffId}
          </span>
        </div>

        <div className="dashboard-date">
          {new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
          })}
        </div>
      </header>

      {/* BEAUTIFUL BLURRED WELCOME CARD */}

      <section
        className="staff-photo-banner"
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: "22px",
          padding: "40px",
          margin: "25px 0",
          minHeight: "240px",
          display: "flex",
          alignItems: "center",
          boxShadow: "0 8px 25px rgba(80,50,35,0.15)",
          border: "1px solid #ead8c8"
        }}
      >

        {/* Blurred background photo */}

        <div
          style={{
            position: "absolute",
            inset: "-8px",
            backgroundImage: `url("${EVENT_IMAGES.anniversary}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(5px)",
            transform: "scale(1.05)"
          }}
        />

        {/* Soft cream overlay */}

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(255,248,239,0.78)"
          }}
        />

        {/* Welcome message */}

        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: "750px"
          }}
        >
          <span
            style={{
              color: "#a87942",
              fontSize: "12px",
              fontWeight: "700",
              letterSpacing: "2px"
            }}
          >
            ✦ MAKE EVERY CELEBRATION SPECIAL ✦
          </span>

          <h2
            style={{
              color: "#49332b",
              fontSize: "30px",
              fontWeight: "700",
              margin: "14px 0",
              lineHeight: "1.3"
            }}
          >
            Beautiful events begin with a great team.
          </h2>

          <p
            style={{
              color: "#654f43",
              fontSize: "16px",
              lineHeight: "1.7",
              marginBottom: "22px"
            }}
          >
            Thank you for making every celebration special.
            Your creativity and hard work make every event memorable!
          </p>

          <button
            className="banner-button"
            onClick={() => setActiveTab("My Events")}
          >
            Explore My Events →
          </button>
        </div>
      </section>

      {/* STAFF NAVIGATION */}

      <nav className="dashboard-nav staff-dashboard-nav">

        <button
          className={activeTab === "Overview" ? "active" : ""}
          onClick={() => setActiveTab("Overview")}
        >
          Overview
        </button>

        <button
          className={activeTab === "My Events" ? "active" : ""}
          onClick={() => setActiveTab("My Events")}
        >
          My Events
        </button>

      </nav>

      {/* OVERVIEW SECTION */}

      {activeTab === "Overview" && (
        <>
          <section className="dashboard-stats staff-stats">

            <div className="stat-card stat-purple">
              <span className="stat-icon">▣</span>
              <p>Assigned Events</p>
              <h2>{assignedBookings.length}</h2>
              <small>Your assigned work</small>
            </div>

            <div className="stat-card stat-orange">
              <span className="stat-icon">☀</span>
              <p>Today's Events</p>
              <h2>{todayEvents}</h2>
              <small>Events scheduled today</small>
            </div>

            <div className="stat-card stat-blue">
              <span className="stat-icon">◷</span>
              <p>In Progress</p>
              <h2>{inProgress}</h2>
              <small>Work currently active</small>
            </div>

            <div className="stat-card stat-green">
              <span className="stat-icon">✓</span>
              <p>Completed Work</p>
              <h2>{completed}</h2>
              <small>Finished assigned events</small>
            </div>

          </section>

          <section className="dashboard-section staff-summary-section">

            <div className="section-title-row">
              <div>
                <span className="dashboard-eyebrow">
                  YOUR PERFORMANCE
                </span>

                <h2>Work Summary</h2>
                <p>Your assigned event progress.</p>
              </div>

              <button
                className="dashboard-action-btn"
                onClick={() => setActiveTab("My Events")}
              >
                View My Events →
              </button>
            </div>

            <div className="staff-summary-card">

              <div className="summary-icon">✦</div>

              <div>
                <h3>{assignedBookings.length} Events Assigned</h3>

                <p>
                  {completed} completed and {inProgress} currently in progress.
                </p>
              </div>

              <div className="summary-total">
                <strong>{completionPercentage}%</strong>
                <span>Completion</span>
              </div>

            </div>

            <div className="progress-track staff-overall-progress">
              <div
                className="progress-fill"
                style={{ width: `${completionPercentage}%` }}
              />
            </div>

          </section>
        </>
      )}

      {/* MY EVENTS SECTION */}

      {activeTab === "My Events" && (
        <section className="dashboard-section">

          <div className="section-title-row">
            <div>
              <span className="dashboard-eyebrow">
                YOUR WORKSPACE
              </span>

              <h2>My Assigned Events</h2>

              <p>
                View and update only the events assigned to your account.
              </p>
            </div>

            <span className="count-pill">
              {assignedBookings.length} Events
            </span>
          </div>

          {assignedBookings.length === 0 ? (
            <div className="dashboard-empty">

              <div className="empty-icon">✦</div>

              <h3>No events assigned yet</h3>

              <p>
                Your assigned events will appear here when Admin assigns work to you.
              </p>

            </div>
          ) : (

            <div className="staff-event-grid">

              {assignedBookings.map(booking => {

                const completedTasks = booking.completedTasks || [];

                const progress = Math.round(
                  (completedTasks.length / tasks.length) * 100
                );

                const photos =
                  localPhotos[booking.id] ?? booking.setupPhotos ?? [];

                return (
                  <article
                    className="staff-event-card"
                    key={booking.id}
                  >

                    {/* EVENT COVER */}

                    <div
                      className="staff-card-cover"
                      style={{
                        backgroundImage:
                          `linear-gradient(90deg, rgba(48,32,26,.75), rgba(48,32,26,.08)), url("${getEventImage(booking.event)}")`,
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                      }}
                    >
                      <span>CELEBRIO EVENT #{booking.id}</span>
                      <h3>{booking.event || "Event"}</h3>
                    </div>

                    <div className="staff-event-card-content">

                      {/* CUSTOMER DETAILS */}

                      <div className="staff-event-header">

                        <div>
                          <span className="booking-id">
                            CUSTOMER BOOKING
                          </span>

                          <h3>{booking.name || "Customer"}</h3>
                        </div>

                        <span className="booking-status">
                          {booking.workStatus || "Not Started"}
                        </span>

                      </div>

                      {/* EVENT INFORMATION */}

                      <div className="booking-details-grid">

                        <div>
                          <small>Event Date</small>
                          <strong>
                            {booking.eventDate || booking.date || "Not provided"}
                          </strong>
                        </div>

                        <div>
                          <small>Venue</small>
                          <strong>
                            {booking.venue || booking.location || "Not provided"}
                          </strong>
                        </div>

                        <div>
                          <small>Guests</small>
                          <strong>
                            {booking.guests || "Not provided"}
                          </strong>
                        </div>

                        <div>
                          <small>Customer</small>
                          <strong>
                            {booking.name || "Not provided"}
                          </strong>
                        </div>

                        <div>
                          <small>Theme</small>
                          <strong>
                            {booking.theme || booking.customization?.theme || "Not selected"}
                          </strong>
                        </div>

                        <div>
                          <small>Colours</small>
                          <strong>
                            {booking.colors || booking.customization?.colors || "Not selected"}
                          </strong>
                        </div>

                      </div>

                      {/* INSTRUCTIONS */}

                      <div className="staff-instructions">

                        <strong>Admin Instructions</strong>

                        <p>
                          {booking.adminInstructions || "No special instructions added yet."}
                        </p>

                        <strong>Requirements</strong>

                        <p>
                          {booking.customRequirements || booking.ideas || "No additional requirements."}
                        </p>

                      </div>

                      {/* WORK STATUS */}

                      <label className="dashboard-field">
                        Work Progress

                        <select
                          value={booking.workStatus || "Not Started"}
                          onChange={e =>
                            changeBooking(booking.id, {
                              workStatus: e.target.value
                            })
                          }
                        >
                          <option>Not Started</option>
                          <option>In Progress</option>
                          <option>Completed</option>
                        </select>
                      </label>

                      {/* CHECKLIST */}

                      <div className="checklist-heading">
                        <strong>Event Setup Checklist</strong>

                        <span>
                          {completedTasks.length}/{tasks.length} completed
                        </span>
                      </div>

                      <div className="progress-track">
                        <div
                          className="progress-fill"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <div className="staff-checklist">

                        {tasks.map(task => (
                          <label
                            key={task}
                            className="checklist-item"
                          >
                            <input
                              type="checkbox"
                              checked={completedTasks.includes(task)}
                              onChange={e =>
                                updateTask(booking, task, e.target.checked)
                              }
                            />

                            <span>{task}</span>
                          </label>
                        ))}

                      </div>

                      {/* PROGRESS UPDATE */}

                      <label className="dashboard-field">
                        Progress Update

                        <textarea
                          value={booking.staffUpdate || ""}
                          placeholder="Write your work update..."
                          onChange={e =>
                            changeBooking(booking.id, {
                              staffUpdate: e.target.value
                            })
                          }
                        />
                      </label>

                      {/* PHOTO UPLOAD */}

                      <label className="dashboard-field photo-upload-field">
                        <span>Upload Setup Photos</span>

                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          disabled={!!uploading[booking.id]}
                          onChange={e => {
                            const selectedFiles = Array.from(
                              e.target.files || []
                            );

                            handlePhotoUpload(booking, selectedFiles);
                            e.target.value = "";
                          }}
                        />
                      </label>

                      {uploadMessages[booking.id] && (
                        <p
                          role="status"
                          className={
                            uploadMessages[booking.id].includes("successfully")
                              ? "upload-message success"
                              : uploadMessages[booking.id].includes("Uploading")
                                ? "upload-message"
                                : "upload-message error"
                          }
                        >
                          {uploadMessages[booking.id]}
                        </p>
                      )}

                      {/* UPLOADED PHOTOS */}

                      {photos.length > 0 && (
                        <div className="staff-uploaded-photos">

                          <strong>Uploaded Setup Photos</strong>

                          <div className="staff-photo-gallery">

                            {photos.map((photo, index) => {
                              const photoUrl = getPhotoUrl(photo);

                              return (
                                <a
                                  key={`${photo}-${index}`}
                                  href={photoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <img
                                    src={photoUrl}
                                    alt={`Event setup ${index + 1}`}
                                    onError={e => {
                                      e.currentTarget.alt =
                                        "Photo could not be loaded";
                                    }}
                                  />
                                </a>
                              );
                            })}

                          </div>
                        </div>
                      )}

                      {/* SAVE UPDATE */}

                      <button
                        className="dashboard-action-btn staff-save-btn"
                        onClick={() =>
                          changeBooking(booking.id, {
                            staffUpdate:
                              booking.staffUpdate || "Work update submitted"
                          })
                        }
                      >
                        Save Progress Update
                      </button>

                      {/* PAYMENT STATUS */}

                      <div className="staff-payment-info">
                        Payment Status:
                        <strong>
                          {booking.paymentStatus || "Unpaid"}
                        </strong>
                      </div>

                    </div>
                  </article>
                );
              })}

            </div>
          )}

        </section>
      )}

    </main>
  );
}