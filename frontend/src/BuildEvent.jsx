export default function BuildEvent({ onSubmit }) {
  function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    onSubmit?.(data);
  }

  return (
    <div className="build-event-page">

      {/* HERO SECTION */}
      <section className="build-event-hero">
        <div className="build-event-hero-text">
          <span>✦ YOUR DREAM. OUR CREATIVITY.</span>

          <h1>
            Let's create a celebration{" "}
            <em>that feels like you.</em>
          </h1>

          <p>
            Every little detail matters. Tell us your vision,
            your colors, and your dreams. We'll turn them into
            a beautiful memory.
          </p>
        </div>

        <div className="build-event-hero-photos">
          <img
            className="build-event-photo-main"
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85"
            alt="Elegant wedding decoration"
          />

          <img
            className="build-event-photo-small"
            src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=85"
            alt="Colorful birthday decoration"
          />

          <div className="build-event-photo-note">
            <span>MADE WITH LOVE</span>
            <strong>Your moment, your magic ✨</strong>
          </div>
        </div>
      </section>

      {/* FORM SECTION */}
      <section className="build-event-form-section">

        <div className="build-event-form-heading">
          <span>YOUR CELEBRATION DETAILS</span>
          <h2>
            Bring your <em>vision to life.</em>
          </h2>
          <p>
            Share a few details with us to begin your special setup.
          </p>
        </div>

        <div className="build-event-form-layout">

          <form
            className="build-event-form"
            onSubmit={handleSubmit}
          >

            <div className="build-event-form-top">
              <span>✦ EVENT PLANNER</span>
              <h3>Tell us about your event</h3>
            </div>

            <div className="build-event-fields">

              <div className="build-event-field">
                <label>Occasion *</label>
                <input
                  name="occasion"
                  placeholder="e.g. Birthday, Wedding"
                  required
                />
              </div>

              <div className="build-event-field">
                <label>Event Date</label>
                <input
                  name="eventDate"
                  type="date"
                />
              </div>

              <div className="build-event-field">
                <label>Decoration Theme</label>
                <input
                  name="theme"
                  placeholder="e.g. Floral, Royal, Minimal"
                />
              </div>

              <div className="build-event-field">
                <label>Preferred Colors</label>
                <input
                  name="colors"
                  placeholder="e.g. Pink, White & Gold"
                />
              </div>

              <div className="build-event-field">
                <label>Your Budget (₹)</label>
                <input
                  name="budget"
                  type="number"
                  min="0"
                  placeholder="Enter your budget"
                />
              </div>

              <div className="build-event-field">
                <label>Number of Guests</label>
                <input
                  name="guests"
                  type="number"
                  min="1"
                  placeholder="Expected guests"
                />
              </div>

              <div className="build-event-field full-field">
                <label>Event Venue</label>
                <input
                  name="venue"
                  placeholder="Home, hotel, lawn or other location"
                />
              </div>

              <div className="build-event-field full-field">
                <label>Additional Requirements</label>
                <textarea
                  name="requirements"
                  rows="4"
                  placeholder="Tell us about special decorations, flowers, lights, cake table, surprises or anything you have in mind..."
                />
              </div>

            </div>

            <button
              className="build-event-submit"
              type="submit"
            >
              Send Your Event Idea <span>↗</span>
            </button>

            <p className="build-event-form-footnote">
              ✦ Every celebration is designed with love and care.
            </p>

          </form>

          {/* SIDE IMAGE CARD */}
          <aside className="build-event-side-card">

            <img
              src="https://images.unsplash.com/photo-1464366400600-7168b8af4bc3?auto=format&fit=crop&w=900&q=85"
              alt="Beautiful event decoration"
            />

            <div className="build-event-side-content">
              <span>THE CELEBRIO EXPERIENCE</span>

              <h3>
                Little details.
                <br />
                Big memories.
              </h3>

              <p>
                From dreamy themes to thoughtful finishing
                touches, we make your celebration feel truly special.
              </p>

              <div className="build-event-side-bottom">
                <span>DESIGNED FOR YOUR MOMENT</span>
                <span>✦</span>
              </div>
            </div>

          </aside>

        </div>
      </section>
    </div>
  );
}