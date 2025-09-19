import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{
      padding: "1rem",
      background: "#111",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      gap: "12px"
    }}>
      <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Home</Link>
      <Link to="/cart" style={{ color: "#fff", textDecoration: "none" }}>Carrinho</Link>
      <Link to="/orders" style={{ color: "#fff", textDecoration: "none" }}>Pagamento</Link>
    </nav>
  );
}
