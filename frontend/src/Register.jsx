export default function Register() {
  return (
    <div style={{ maxWidth: 380, margin: "40px auto", padding: 25 }}>
      <h2>Create Account</h2>
      <form>
        <input placeholder="Full Name" required style={field} />
        <input placeholder="Email" type="email" required style={field} />
        <input placeholder="Password" type="password" required style={field} />
        <button style={button}>Register</button>
      </form>
    </div>
  );
}

const field = { width: "100%", padding: 12, margin: "10px 0", boxSizing: "border-box" };
const button = { padding: 12, width: "100%", background: "#a77b50", color: "white", border: 0, cursor: "pointer" };