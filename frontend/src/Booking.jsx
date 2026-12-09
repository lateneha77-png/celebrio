import { useState } from "react";

function Booking({ onBack }) {
  const [loading, setLoading] = useState(false);

  const handleBooking = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    const booking = {
      name: data.name,
      event: data.event,
      eventDate: data.date,
      venue: data.venue,
      guests: Number(data.guests),
      budget: data.budget,
      theme: data.theme,
      colors: data.colors,
      customRequirements: data.requirements || "",
      status: "Pending"
    };

    try {
      setLoading(true);

      const response = await fetch("your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(booking)
      });

      if (!response.ok) {
        throw new Error(await response.text());
      }

      const savedBooking = await response.json();
      alert("Booking submitted successfully! ID: " + savedBooking.id);
      form.reset();

    } catch (error) {
      alert("Booking failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-image">
        <span>LET'S CELEBRATE SOMETHING BEAUTIFUL</span>
        <h1>Your moment.<br /><em>Your vision.</em></h1>
        <p>Tell us about your celebration. We'll take care of the magic.</p>
      </div>

      <div className="booking-form">
        <span className="eyebrow">PERSONALIZE YOUR CELEBRATION</span>
        <h2>Plan your <em>event.</em></h2>
        <p className="booking-intro">Share a few details to help us create something special.</p>

        <form onSubmit={handleBooking}>
          <div className="booking-fields">
            <label>
              Your full name
              <input type="text" name="name" placeholder="Enter your name" required />
            </label>

            <label>
              Event type
              <select name="event" required defaultValue="">
                <option value="" disabled>Select occasion</option>
                <option>Birthday</option>
                <option>Wedding</option>
                <option>Engagement</option>
                <option>Anniversary</option>
                <option>Baby Shower</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Event date
              <input
                type="date"
                name="date"
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </label>

            <label>
              Event venue / location
              <input type="text" name="venue" placeholder="Where will it be held?" required />
            </label>

            <label>
              Number of guests
              <input type="number" name="guests" placeholder="Estimated guests" min="1" required />
            </label>

            <label>
              Your budget
              <select name="budget" defaultValue="">
                <option value="" disabled>Select your budget</option>
                <option>Below ₹5,000</option>
                <option>₹5,000 – ₹10,000</option>
                <option>₹10,000 – ₹25,000</option>
                <option>₹25,000 – ₹50,000</option>
                <option>₹50,000+</option>
              </select>
            </label>

            <label>
              Decoration theme
              <select name="theme" defaultValue="">
                <option value="" disabled>Choose your style</option>
                <option>Elegant & Minimal</option>
                <option>Floral & Romantic</option>
                <option>Luxury & Glam</option>
                <option>Modern & Chic</option>
                <option>Traditional</option>
                <option>Custom Theme</option>
              </select>
            </label>

            <label>
              Preferred colors
              <input type="text" name="colors" placeholder="e.g. Ivory, gold and blush" />
            </label>
          </div>

          <label className="requirements-label">
            Additional details
            <textarea
              name="requirements"
              placeholder="Tell us about your ideas, decoration preferences or special requirements..."
              rows="5"
            />
          </label>

          <button className="booking-submit" type="submit" disabled={loading}>
            {loading ? "Submitting your request..." : "Submit Event Request  ↗️"}
          </button>

          <p className="booking-small-note">
            ✦ Your request will be sent to our event team for confirmation.
          </p>

          {onBack && (
            <button type="button" className="booking-back" onClick={onBack}>
              ← Back to home
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

export default Booking;