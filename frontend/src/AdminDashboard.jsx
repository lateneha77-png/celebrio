export default function AdminDashboard({ bookings = [], onStatusChange, onDelete }) {
  return (
    <div style={{ padding: 25 }}>
      <h2>Admin Dashboard</h2>
      <p>Manage customer event bookings.</p>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["Name", "Event", "Date", "Status", "Action"].map(x => (
                <th key={x} style={cell}>{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {bookings.map(b => (
              <tr key={b.id}>
                <td style={cell}>{b.name}</td>
                <td style={cell}>{b.event}</td>
                <td style={cell}>{b.eventDate}</td>
                <td style={cell}>
                  <select value={b.status || "Pending"} onChange={e => onStatusChange?.(b.id, e.target.value)}>
                    {["Pending", "Approved", "Rejected", "Completed"].map(s => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td style={cell}>
                  <button onClick={() => onDelete?.(b.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const cell = { border: "1px solid #ddd", padding: 10, textAlign: "left" };