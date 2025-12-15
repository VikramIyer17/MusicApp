/*
This document was made by Ethan Worlton, but was later merged into server.js to consolidate backend code.
This file remains as proof of the work I put in.



var fs = require("fs");
var express = require("express");
var app = express();
var cors = require("cors");
var bodyParser = require("body-parser");

app.use(cors());
app.use(bodyParser.json());

const port = "8081";
const host = "localhost";

app.listen(port, () => {
  console.log("App listenting at http://%s:%s", host, port);
});

const { MongoClient } = require("mongodb");
const url = "mongodb://127.0.0.1:27017";
const dbName = "secoms3190";
const client = new MongoClient(url);
const db = client.db(dbName);

app.get("/", async (req, res) => {
  try {
    await client.connect();
    console.log("Connected to the MongoDB collection for GET all songs");
    const query = {};
    const songs = await db.collection("songs").find(query).toArray();
    console.log(songs);
    return res.status(200).json(songs);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.get("/details/:id", async (req, res) => {
  try {
    await client.connect();
    console.log("Connected to the MongoDB collection for GET");
    const id = req.params.id;

    if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const query = { id: parseInt(id) };
    const result = await db.collection("songs").findOne(query);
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
    await client.connect();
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

    const result = await db.collection("songs").insertOne(newSong);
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
    await client.connect();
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

    const result = await db
      .collection("songs")
      .updateOne({ id: id }, { $set: updateData });

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "No such song found" });
    }

    const updatedSong = await db.collection("songs").findOne({ id: id });
    return res
      .status(200)
      .json({ message: "Song updated successfully", song: updatedSong });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});
*/
