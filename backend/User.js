const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    email: String,
    password: String,
    role: String,
    viewHistory: [String],
    playlists: [String],
    favorites: [String],
});

module.exports = mongoose.model("User", UserSchema);
