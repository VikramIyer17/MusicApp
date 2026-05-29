import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./NavBar.css";

export default function NavBar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="navbar">
            {/* LEFT */}
            <div className="nav-left">
                <Link className="nav-logo" to="/">🎵 MusicApp</Link>
            </div>

            {/* RIGHT */}
            <div className="nav-right">
                {!user && (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/signup">Signup</Link>
                    </>
                )}

                {user && (
                    <>
                        <Link to="/">Home</Link>
                        <Link to="/profile">Profile</Link>
                        <Link to="/details">Songs</Link>

                        {user.role === "admin" && (
                            <Link to="/admin">Admin</Link>
                        )}

                        <span className="nav-user">
              {user.email}
            </span>

                        <button className="logout-btn" onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}
