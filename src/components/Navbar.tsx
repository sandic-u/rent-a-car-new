import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#0e4d92",
        padding: "10px 20px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
      }}
    >
      <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
      <Link to="/ponuda" style={{ color: "white", textDecoration: "none" }}>Ponuda</Link>
      <Link to="/kontakt" style={{ color: "white", textDecoration: "none" }}>Kontakt</Link>
      <Link to="/uslovi" style={{ color: "white", textDecoration: "none" }}>Uslovi</Link>
    </nav>
  );
}
