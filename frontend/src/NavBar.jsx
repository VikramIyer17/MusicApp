import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from './AuthContext.jsx'

export default function NavBar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="nav">
            <div className="nav-left">
                <Link to="/">Project</Link>
            </div>
            <div className="nav-right">
                {!user && <>
                    <Link to="/login">Login</Link>
                    <Link to="/signup">Signup</Link>
                </>}
                {user && user.role === "user" && <>
                    <Link to="/">Home</Link>
                </>}
                {user?.role === "admin" && (
                    <Link to="/admin">Admin</Link>
                )}

                {user && (
                    <span>{user.email} ({user.role})</span>
                )}
                {user && <>
                    <span className="nav-username">{user.username} ({user.role})</span>
                    <button className="linkish" onClick={handleLogout}>Logout</button>
                </>}
                <Link to = "/details">Details</Link>
            </div>
        </nav>
    );
}
