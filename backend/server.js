// =======================
// IMPORTS
// =======================
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { MongoClient } = require("mongodb");
const bodyParser = require("body-parser");
const User = require("./User");

const app = express();

// =======================
// MIDDLEWARE
// =======================
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

// =======================
// MONGOOSE (USERS / AUTH)
// =======================
mongoose
    .connect("mongodb://127.0.0.1:27017/coms319finalproject")
    .then(() => console.log("✅ Mongoose connected (fp DB)"))
    .catch((err) => console.error(err));

// =======================
// MONGODB NATIVE (SONGS)
// =======================
const mongoUrl = "mongodb://127.0.0.1:27017";
const client = new MongoClient(mongoUrl);
let songsDB;

async function connectMongo() {
    await client.connect();
    songsDB = client.db("coms319finalproject");
    console.log("✅ MongoClient connected (secoms3190 DB)");
}
connectMongo();

// =======================
// AUTH ROUTES
// =======================
app.post("/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });

    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    res.json({
        email: user.email,
        role: user.role,
    });
});

app.post("/auth/signup", async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Missing fields" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
        return res.status(400).json({ message: "Email already exists" });
    }

    const newUser = new User({
        email,
        password,
        role: "user",
        viewHistory: [],
        playlists: [],
        favorites: [],
    });

    await newUser.save();
    res.json({ success: true });
});

// =======================
// PROFILE / USERS
// =======================
app.get("/api/profile/:email", async (req, res) => {
    const user = await User.findOne({ email: req.params.email });
    res.json(user);
});

app.get("/api/users", async (req, res) => {
    const users = await User.find({}, "email role");
    res.json(users);
});

// =======================
// SONG ROUTES
// =======================
app.get("/details", async (req, res) => {
    const songs = await songsDB.collection("songs").find({}).toArray();
    res.json(songs);
});

app.get("/details/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (!id || id <= 0) {
        return res.status(400).json({ error: "Invalid ID" });
    }

    const song = await songsDB.collection("songs").findOne({ id });
    if (!song) {
        return res.status(404).json({ error: "Song not found" });
    }

    res.json(song);
});

app.put("/details/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (!id || id <= 0) {
        return res.status(400).json({ error: "Invalid ID" });
    }

    const result = await songsDB
        .collection("songs")
        .updateOne({ id }, { $set: req.body });

    if (result.matchedCount === 0) {
        return res.status(404).json({ error: "Song not found" });
    }

    const updated = await songsDB.collection("songs").findOne({ id });
    res.json(updated);
});

// =======================
// START SERVER
// =======================
const PORT = 8081;
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
