import React from "react";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import { useAuth } from "./AuthContext.jsx";

var UI;

function Submission() {
  const [songName, setSongName] = useState();
  const [artist, setArtist] = useState();
  const [year, setYear] = useState();
  const [genre, setGenre] = useState();
  const [image, setImage] = useState();
  const [description, setDescription] = useState();
  const [songLink, setSongLink] = useState();
  const [review, setReview] = useState();
  const [confSubmission, setConfSubmission] = useState(0);
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState();
  const [data, setData] = useState();
  const [error, setError] = useState();
  const [playlist, setPlaylist] = useState();
  const { user } = useAuth();

  const type = searchParams.get("type");
  const songId = parseInt(searchParams.get("songId"));
  console.log("Type: " + type + ", Song ID: " + songId);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (type === "review") {
      if (!songId || isNaN(songId) || songId <= 0 || !review) {
        alert("Invalid song ID or no review.");
      }
      fetch(`http://localhost:8081/details/${id}`)
        .then((response) => {
          return response.json();
        })
        .then((data) => {
          setSong(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
      if (error) {
        alert("Error loading song data: " + error);
        return;
      }
      if (!loading) {
        reviewList = data.reviews;
        reviewList.push({ user: user.username, review: review });
        const response = await fetch(
          `http://localhost:8081/details/${songId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ reviews: reviewList }),
          }
        );
      }
    } else if (type === "playlistCreate") {
      if (!playlist) {
        alert("Please enter a playlist name.");
      }

      const response = await fetch(
        `http://localhost:8081/api/playlists/create/${user.email}/${playlist}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email: user.email, playlistName: playlist }),
        }
      );
      if (response.status === 201) {
        alert("Playlist created successfully!");
      } else if (response.status === 409) {
        alert("Playlist already exists!");
      }
      return;
    } else if (type === "playlist") {
      if (!playlist) {
        alert("Please enter a playlist name.");
      }

      const response = await fetch(
        `http://localhost:8081/api/playlists/${user.email}/${playlist}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ songId: songId }),
        }
      );
      if (response.status === 200) {
        alert("Song added to playlist!");
      } else {
        alert("Failed to add song to playlist.");
      }
    } else {
      var song = {
        title: songName,
        artist: artist,
        year: year,
        genre: genre,
        image: image,
        description: description,
        link: songLink,
      };

      const response = await fetch("http://localhost:8081/submission", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(song),
      });
      if (response.status === 201) {
        setConfSubmission(201);
      } else {
        setConfSubmission(response.status);
      }
    }
  };

  if (type === "review") {
    if (!user) {
      UI = <h2>Please log in to submit a review.</h2>;
    } else if (user.role !== "admin") {
      return (
        <Form>
          <Form.Group className="mb-3" controlId="review">
            <Form.Label>Write your review here!</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter review"
              value={review}
              onChange={(e) => setReview(e.target.value)}
            />
          </Form.Group>
          <Button variant="primary" type="submit" onClick={handleSubmit}>
            Submit
          </Button>
        </Form>
      );
    }
  } else if (type === "playlist" || type === "playlistCreate") {
    return (
      <Form>
        <Form.Group className="mb-3" controlId="review">
          <Form.Label>What is the name of the playlist?</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter name"
            value={playlist}
            onChange={(e) => setPlaylist(e.target.value)}
          />
        </Form.Group>
        <Button variant="primary" type="submit" onClick={handleSubmit}>
          Submit
        </Button>
      </Form>
    );
  } else {
    if (confSubmission === 0) {
      UI = (
        <Form>
          <Form.Group className="mb-3" controlId="formName">
            <Form.Label>Song Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter song name"
              value={songName}
              onChange={(e) => setSongName(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formArtist">
            <Form.Label>Song Artist</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter artist"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formYear">
            <Form.Label>Release Year</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter release year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formGenre">
            <Form.Label>Genre</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formImage">
            <Form.Label>Album Cover</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter image URL"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />
            <Form.Text className="text-muted">
              Right click on an image and select "Copy image address" to get a
              URL.
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formInfo">
            <Form.Label>Background Information</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter background information or description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formLink">
            <Form.Label>Audio Link</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter a link to a youtube video"
              value={songLink}
              onChange={(e) => setSongLink(e.target.value)}
            />
          </Form.Group>

          <Button variant="primary" type="submit" onClick={handleSubmit}>
            Submit
          </Button>
        </Form>
      );
    } else if (confSubmission === 201) {
      UI = <h2>Submission successful! Thank you for your contribution!</h2>;
    } else if (confSubmission === 400) {
      UI = <h2>Submission failed! Missing or invalid information!</h2>;
    } else {
      UI = <h2>Something went wrong! Status code: {confSubmission}</h2>;
    }
  }
  return UI;
}
export default Submission;
