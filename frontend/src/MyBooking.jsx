import { useState, useEffect } from "react";

function MyBookings({ onBack }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      const response = await fetch("your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com/api/bookings");

      if (!response.ok) {
        throw new Error("Could not load bookings");
      }

      const data = await response.json();
      setBookings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const deleteBooking = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) {
      return;
    }

    try {
      const response = await fetch(
  `your url is: ttps://licence-traditional-hartford-experiencing.trycloudflare.com/api/bookings/${id}`,
  { method: "DELETE" }
);
      if (!response.ok) {
        throw new Error("Could not delete booking");
      }

      setBookings((previous) =>
        previous.filter((item) => item.id !== id)
      );

      alert("Booking deleted successfully!");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <section className="my-bookings-page">
      <h1>My Celebrations 💗</h1>
      <p>All your special event bookings in one place!</p>

      {loading ? (
        <h2>Loading your bookings...</h2>
      ) : error ? (
        <h2>{error}</h2>
      ) : bookings.length === 0 ? (
        <div className="saved-booking-card">
          <h2>🎈 No Bookings Yet!</h2>
          <p>Your celebrations will appear here.</p>
          <button onClick={onBack}>Book Your Event</button>
        </div>
      ) : (
        <div className="saved-bookings">
          {bookings.map((item) => (
            <div className="saved-booking-card" key={item.id}>
              <h2>🎉 {item.event}</h2>
              <p>🆔 Booking ID: {item.id}</p>
              <p>👤 {item.name}</p>
              <p>📅 {item.eventDate}</p>
              <p>📍 {item.venue}</p>
              <p>👥 {item.guests} Guests</p>
              <p>
                💌 {item.customRequirements || "No special requirements"}
              </p>
              <p>📌 Status: {item.status}</p>

              <button onClick={() => deleteBooking(item.id)}>
                Delete Booking
              </button>
            </div>
          ))}
        </div>
      )}

      <button onClick={onBack}>Back to Home</button>
    </section>
  );
}

export default MyBookings;