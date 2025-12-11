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

app.get("/details/:id", async (req, res) => {
  await client.connect();
  console.log("Connected to the MongoDB collection for GET");
  const query = { id: parseInt(req.params.id) };
  const result = await db.collection("songs").findOne(query);
  console.log(result);

  if (!result) {
    res.status(404);
    res.send({ error: "There was no song found with that id!" });
    return;
  }

  res.status(200);
  res.send(result);
});
