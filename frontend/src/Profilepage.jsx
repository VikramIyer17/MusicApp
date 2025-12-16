import { useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import "./profile.css";
import React from "react";

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/profile/${user.email}`)
      .then((res) => res.json())
      .then((data) => setProfile(data));
  }, []);

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="music-profile-container">
      <h1>🎵 Your Music Profile</h1>

      <section>
        <h3>Recently Played</h3>
        <ul>
          {profile.viewHistory.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Your Playlists</h3>
        <ul>
          {profile.playlists.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Favorites</h3>
        <ul>
          {profile.favorites.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
