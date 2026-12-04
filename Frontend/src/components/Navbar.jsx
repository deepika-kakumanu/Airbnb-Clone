import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        stayscape<span>.</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Explore</Link>
        <Link to="/login">Login</Link>
        <Link to="/register" className="signup-btn">
          Sign up
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;