import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      padding: "20px 10%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>
      <h3>Indya Poshakh</h3>
      <div style={{ display: "flex", gap: "25px" }}>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/projects">Collections</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
}
