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

app.post("/api/playlists/:email", async (req, res) => {
  const { name } = req.body;

  await User.updateOne(
    { email: req.params.email },
    { $addToSet: { playlists: { name, songs: [] } } }
  );

  res.json({ success: true });
});

// ADD SONG TO PLAYLIST
app.post("/api/playlists/:email/:playlistName", async (req, res) => {
  const { songId } = req.body;

  await User.updateOne(
    { email: req.params.email, "playlists.name": req.params.playlistName },
    { $addToSet: { "playlists.$.songs": songId } }
  );

  res.json({ success: true });
});

// =======================
// PROFILE / USERS
// =======================
app.get("/api/profile/:email", async (req, res) => {
  console.log("Fetching profile for:", req.params.email);
  const user = await User.findOne({ email: req.params.email });
  res.json(user);
});

app.get("/api/users", async (req, res) => {
  const users = await User.find({}, "email role");
  res.json(users);
});

app.post("/api/playlists/:email/:playlistName", async (req, res) => {
  try {
    const { songId } = req.body;
    if (!songId || Object.keys(songId).length === 0) {
      return res
        .status(400)
        .json({ error: "Missing information for adding to playlist" });
    }
    if (!req.params.email || !req.params.playlistName) {
      return res
        .status(400)
        .json({ error: "Missing email or playlist name in parameters" });
    }

    await User.updateOne(
      { email: req.params.email, "playlists.name": req.params.playlistName },
      { $addToSet: { "playlists.$.songs": songId } }
    );
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
  return res.status(200).json({ success: true });
});

app.post("/api/playlists/create/:email/:playlistName", async (req, res) => {
  try {
    const { email, playlistName } = req.params;

    if (!email || !playlistName) {
      return res.status(400).json({ error: "Missing email or playlist name" });
    }

    const existingPlaylist = await User.findOne({
      email: email,
      "playlists.name": playlistName,
    });

    if (existingPlaylist) {
      return res
        .status(409)
        .json({ error: `Playlist named '${playlistName}' already exists` });
    }

    await User.updateOne(
      { email: email },
      { $push: { playlists: { name: playlistName, songs: [] } } }
    );

    return res.status(201).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post("/api/favorites/:email", async (req, res) => {
  try {
    const { songId } = req.body;

    if (!songId) {
      return res
        .status(400)
        .json({ error: "No Request Information received." });
    }

    if (!req.params.email) {
      return res.status(400).json({ error: "Missing Email." });
    }

    await User.updateOne(
      { email: req.params.email },
      { $addToSet: { favorites: songId } }
    );

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.delete("/api/favorites/:email", async (req, res) => {
  try {
    const { songId } = req.body;
    if (!songId) {
      return res
        .status(400)
        .json({ error: "No Request Information received." });
    }
    if (!req.params.email) {
      return res.status(400).json({ error: "Missing Email." });
    }
    await User.updateOne(
      { email: req.params.email },
      { $pull: { favorites: songId } }
    );
    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post("/api/history/:email", async (req, res) => {
  try {
    const { songId } = req.body;

    if (!songId) {
      return res
        .status(400)
        .json({ error: "No Request Information received." });
    }

    if (!req.params.email) {
      return res.status(400).json({ error: "Missing Email." });
    }

    await User.updateOne(
      { email: req.params.email },
      { $push: { history: songId } }
    );

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// =======================
// SONG ROUTES
// =======================
app.get("/", async (req, res) => {
  try {
    console.log("Connected to the MongoDB collection for GET all songs");
    const query = {};
    const songs = await songsDB.collection("songs").find(query).toArray();
    console.log(songs);
    return res.status(200).json(songs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.get("/details/:id", async (req, res) => {
  try {
    console.log("Connected to the MongoDB collection for GET");
    const id = req.params.id;

    if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const query = { id: parseInt(id) };
    const result = await songsDB.collection("songs").findOne(query);
    console.log(result);

    if (!result) {
      res.status(404).send({ error: "There was no song found with that id!" });
      return;
    }

    res.status(200).send(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/submission", async (req, res) => {
  try {
    const { title, artist, year, genre, image, description, link } = req.body;

    if (
      !title ||
      !artist ||
      !year ||
      !genre ||
      !image ||
      !description ||
      !link
    ) {
      return res.status(400).json({ error: "Missing required information" });
    }

    if (isNaN(Number(year)) || Number(year) <= 0) {
      return res.status(400).json({ error: "Invalid year value" });
    }

    const newSong = {
      title,
      artist,
      year,
      genre,
      image,
      description,
      link,
    };

    console.log("Connected to the MongoDB collection for POST new song");

    const result = await songsDB.collection("songs").insertOne(newSong);
    console.log(result);

    return res.status(201).json({
      message: "Successfully added new song!",
      song: { _id: result.insertedId, ...newSong },
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.put("/details/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    console.log("Connected to the MongoDB collection for UPDATE");

    if (!id || isNaN(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: "No data received for update" });
    }

    const { title, artist, year, genre, image, description, link } = req.body;

    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (artist !== undefined) updateData.artist = artist;
    if (year !== undefined) updateData.year = year;
    if (genre !== undefined) updateData.genre = genre;
    if (image !== undefined) updateData.image = image;
    if (description !== undefined) updateData.description = description;
    if (link !== undefined) updateData.link = link;

    const result = await songsDB
      .collection("songs")
      .updateOne({ id: id }, { $set: updateData });

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "No such song found" });
    }

    const updatedSong = await songsDB.collection("songs").findOne({ id: id });
    return res
      .status(200)
      .json({ message: "Song updated successfully", song: updatedSong });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// =======================
// START SERVER
// =======================
const PORT = 8081;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
