import React from "react";
import { useAuth } from "./AuthContext.jsx";
import "./profile.css"; // <-- make sure this file exists

export default function ProfilePage() {
    const { user } = useAuth();

    return (
        <div className="music-profile-container">
            <div className="music-profile-header">
                <h1>🎧 Your Music Profile</h1>
                <p>Welcome back, {user?.email.split("@")[0]}</p>
            </div>

            <div className="music-card">
                <h2>Account Details</h2>

                <div className="music-info">
                    <div className="info-row">
                        <span>Email</span>
                        <strong>{user?.email}</strong>
                    </div>
                    <div className="info-row">
                        <span>Role</span>
                        <strong>{user?.role}</strong>
                    </div>
                </div>
            </div>

            <div className="music-section">
                <h3>Your Activity</h3>
                <ul>
                    <li>Recently Played Tracks</li>
                    <li>Recommended Playlists</li>
                    <li>Favorite Artists</li>
                </ul>
            </div>
        </div>
    );
}
