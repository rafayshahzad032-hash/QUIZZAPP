import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isAuthPage = ["/login", "/signup"].includes(location.pathname);

  if (isAuthPage) {
    return null;
  }

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        QUIZZAPP
      </Link>

      <div className="nav-links">
        <Link to="/" className="nav-link">
          Dashboard
        </Link>
        {user ? (
          <button onClick={logout} className="button-secondary">
            Logout
          </button>
        ) : (
          <Link to="/login" className="button-secondary">
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;