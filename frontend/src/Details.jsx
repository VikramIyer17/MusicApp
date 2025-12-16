import React from "react";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useAuth } from "./AuthContext.jsx";

function Details() {
  const [searchParams, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [song, setSong] = useState(null);
  const [error, setError] = useState(null);
  const [songId, setSongId] = useState(0);

  useEffect(() => {
    const id = searchParams.get("id");
    setSongId(id);
    if (!id) {
      setParams({ id: 1 });
      setError("No song ID provided. Please refresh.");
      setLoading(false);
      return;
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
  }, [searchParams]);

  if (loading) {
    return (
      <Container className="mt-3">
        <h2>Loading...</h2>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <h1>Error: {error}</h1>
      </Container>
    );
  }

  const { user } = useAuth();
  async function addToHistory() {
    const res = await fetch(`http://localhost:8081/api/history/${user.email}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ songId: parseInt(songId) }),
    });
  }
  addToHistory();
  console.log(user.history);

  async function handleFavorite() {
    const response = await fetch(
      `http://localhost:8081/api/profile/${user.email}`
    );
    const data = await response.json();
    const favorites = data.favorites;
    if (!favorites.includes(parseInt(songId))) {
      var song = { id: parseInt(songId) };
      const res = await fetch(
        `http://localhost:8081/api/favorites/${user.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ songId: parseInt(songId) }),
        }
      );
      if (res.ok) {
        alert("Song added to favorites!");
      } else {
        alert("Failed to add song to favorites, an error occured.");
      }
    } else {
      var song = { id: parseInt(songId) };
      const res = await fetch(
        "http://localhost:8081/api/favorites/" + user.email,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(song),
        }
      );
      return res;
    }
  }

  return (
    <>
      <Container className="mt-3">
        <Card className="d-flex flex-row align-items-center">
          <Card.Img
            style={{ width: "500px", height: "500px" }}
            variant="left"
            src={
              song.image ||
              "https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg"
            }
          />
          <Card.Body>
            <Card.Text>
              <h2>{song.title || "Unknown Title"}</h2>
              <p>Artist: {song.artist || "Unknown Artist"}</p>
              <p>Genre: {song.genre || "Unknown Genre"}</p>
              <p>Published: {song.year || "Unknown"}</p>
              <p>{song.description || "No description available"}</p>
              {song.link && <a href={song.link}>Take a listen!</a>}
            </Card.Text>
            {user && (
              <Button variant="warning" onClick={() => handleFavorite()}>
                Add to Favorites
              </Button>
            )}
            {user && (
              <Button
                variant="primary"
                href={`/submission?type=playlist&songId=${songId}`}
              >
                Add to Playlist
              </Button>
            )}
            {user && user.role === "admin" && (
              <Button variant="primary" href="/home">
                Edit Song Details
              </Button>
            )}
          </Card.Body>
        </Card>
      </Container>
      <h2 style={{ marginTop: "10px", textAlign: "center" }}>Reviews</h2>
      <Container className="mt-3">
        <Row>
          <Col>
            <Card>
              <Card.Body className="text-center">
                <Card.Text>
                  <p>"This is where a review would be!"</p>
                  <p>- Some guy</p>
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card>
              <Card.Body className="text-center">
                <Card.Text>
                  <p>"This is the second review!"</p>
                  <p>- Some guy</p>
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col>
            <Card>
              <Card.Body className="text-center">
                <Card.Text>
                  <p>"This is my last review!"</p>
                  <p>- Some guy</p>
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      {user && (
        <Container className="d-flex justify-content-end">
          <Button
            className="mt-3 ms-auto"
            variant="primary"
            href={"/submission?type=review&songId=" + songId}
          >
            Leave Review
          </Button>
        </Container>
      )}
      {user && user.role === "admin" && (
        <Container className="d-flex justify-content-end">
          <Button className="mt-3 ms-auto" variant="primary" href="/home">
            Edit Reviews
          </Button>
        </Container>
      )}
      <Container className="d-flex justify-content-end">
        <Button className="mt-3 ms-auto" variant="primary" href="/home">
          Cycle Reviews
        </Button>
      </Container>
      <Container className="d-flex justify-content-end">
        <Button
          className="mt-3 ms-auto"
          variant="primary"
          href={`/details?id=${parseInt(songId) + 1}`}
        >
          Next Song
        </Button>
      </Container>
    </>
  );
}
export default Details;
