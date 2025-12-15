import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";

var confSubmission = 0;
var UI;

function Submission() {
  const [songName, setSongName] = useState();
  const [artist, setArtist] = useState();
  const [year, setYear] = useState();
  const [genre, setGenre] = useState();
  const [image, setImage] = useState();
  const [description, setDescription] = useState();
  const [songLink, setSongLink] = useState();
  const [confSubmission, setConfSubmission] = useState(0);

  const handleSubmit = async (e) => {
    e.preventDefault();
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
  };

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
    console.log("it worked");
    UI = <h2>Submission successful! Thank you for your contribution!</h2>;
  } else if (confSubmission === 400) {
    UI = <h2>Submission failed! Missing or invalid information!</h2>;
  } else {
    UI = <h2>Something went wrong! Status code: {confSubmission}</h2>;
  }
  return UI;
}
export default Submission;
