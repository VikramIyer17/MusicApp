const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Mock login route for RBAC
app.post("/auth/login", (req, res) => {
    const { email, password } = req.body;

    // Hardcoded sample users
    if (email === "admin@test.com" && password === "1234") {
        return res.json({ success: true, role: "admin" });
    }
    if (email === "user@test.com" && password === "1234") {
        return res.json({ success: true, role: "user" });
    }

    return res.json({ success: false, message: "Invalid credentials" });
});

// Sample public API
app.get("/api/message", (req, res) => {
    res.json({ message: "Backend is working!" });
});

// Server
app.listen(3000, () => console.log("Backend running on port 3000"));
