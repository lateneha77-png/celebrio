export default function StaffDashboard({ assignments = [], onUpdate }) {
  return (
    <div style={{ padding: 25 }}>
      <h2>Staff Dashboard</h2>
      <p>View assigned events and update decoration progress.</p>
      {assignments.map(event => (
        <div key={event.id} style={{ padding: 15, margin: "12px 0", background: "#faf6f0", borderRadius: 8 }}>
          <h3>{event.event}</h3>
          <p>Venue: {event.venue}</p>
          <p>Date: {event.eventDate}</p>
          <p>Status: {event.status}</p>
          <button onClick={() => onUpdate?.(event.id, "Setup Started")}>Start Setup</button>{" "}
          <button onClick={() => onUpdate?.(event.id, "Completed")}>Complete</button>
        </div>
      ))}
    </div>
  );
}