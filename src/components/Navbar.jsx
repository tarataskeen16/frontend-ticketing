import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <h1 className="logo">GALAXY EVENT</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/event">Event</Link>

        {!isAuthenticated ? (
          <Link to="/login" className="btn-login">
            Login
          </Link>
        ) : (
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        )}
      </nav>
    </header>
  );
}
