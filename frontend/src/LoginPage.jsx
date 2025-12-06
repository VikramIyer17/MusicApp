import React, { useState } from "react";
import { useAuth } from "./Authcontext.jsx";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleLogin() {
        setError("");

        const res = await fetch("http://localhost:3000/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (!data.success) {
            setError("Invalid email or password");
            return;
        }

        // Save user in context
        login({
            email,
            role: data.role,
        });

        // Redirect based on role
        if (data.role === "admin") navigate("/admin");
        else navigate("/user");
    }

    return (
        <div className="page-container">
            <div className="card">
                <h2>Login</h2>

                <input
                    type="text"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <div className="error">{error}</div>}

                <button onClick={handleLogin}>Log In</button>
            </div>
        </div>
    );
}
