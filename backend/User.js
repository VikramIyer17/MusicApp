const mongoose = require("mongoose");

const PlaylistSchema = new mongoose.Schema({
    name: String,
    songs: [String], // song IDs
});

const UserSchema = new mongoose.Schema({
    email: String,
    password: String,
    role: String,
    viewHistory: [String],
    playlists: [PlaylistSchema],
    favorites: [String],
});

module.exports = mongoose.model("User", UserSchema);
