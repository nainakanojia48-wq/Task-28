import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Right Side */}
      <div className="nav-left">
        <Link to="/Dashboard" className="logo">
          RouteBlog.
        </Link>
      </div>

      {/* Centre */}
      <div className="nav-center">
        <NavLink to="/">Home</NavLink>
      </div>

      {/* Left Side */}
      <div className="nav-right">
        <Link to="/login" className="login-btn">
          Login
        </Link>

        <Link to="/signup" className="signup-btn">
          Sign Up
        </Link>
      </div>
      

    </nav>
  );
}

export default Navbar;

