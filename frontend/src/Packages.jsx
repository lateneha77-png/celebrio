const packages = [
  { name: "Birthday Celebration", price: "₹5,000 onwards", description: "Elegant birthday decoration with balloons and backdrop." },
  { name: "Wedding Decoration", price: "₹25,000 onwards", description: "Beautiful wedding stage and venue decoration." },
  { name: "Baby Shower", price: "₹7,000 onwards", description: "Soft, themed decoration for special moments." },
  { name: "Anniversary", price: "₹5,000 onwards", description: "Romantic decoration for your celebration." }
];

export default function Packages({ onBook }) {
  return (
    <div style={{ padding: 25, textAlign: "center" }}>
      <h2>Our Decoration Packages</h2>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20 }}>
        {packages.map((p, i) => (
          <div key={i} style={{ background: "#faf6f0", padding: 22, width: 230, borderRadius: 12 }}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <strong>{p.price}</strong>
            <br /><br />
            <button onClick={() => onBook?.(p.name)} style={button}>Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const button = { padding: 10, background: "#a77b50", color: "#fff", border: 0, borderRadius: 5, cursor: "pointer" };