import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{ background: "black", padding: "15px" }}>
      <Link
        to="/"
        style={{ color: "white", marginRight: "20px", textDecoration: "none" }}
      >
        Home
      </Link>

      <Link
        to="/products"
        style={{ color: "white", marginRight: "20px", textDecoration: "none" }}
      >
        Products
      </Link>

      <Link
        to="/about"
        style={{ color: "white", textDecoration: "none" }}
      >
        About
      </Link>
    </nav>
  );
}

export default Navbar;