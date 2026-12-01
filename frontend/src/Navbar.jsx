export default function Navbar({ onNavigate }) {
  return (
    <nav style={{ padding: "15px 30px", display: "flex", justifyContent: "space-between", background: "#fff", flexWrap: "wrap" }}>
      <h2 style={{ color: "#A77B50" }}>Celebrio</h2>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}>
        {["Home", "Packages", "Gallery", "Booking", "Login"].map(item => (
          <span key={item} onClick={() => onNavigate(item)} style={{ cursor: "pointer" }}>{item}</span>
        ))}
      </div>
    </nav>
  );
}