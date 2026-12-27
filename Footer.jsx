import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="blog-footer">
      <p>
        © 2023 Route Blog. All rights reserved.
      </p>

      <Link to="/signup" className="register-btn">
        Register for Free
      </Link>

    </footer>
  );
}

export default Footer;
