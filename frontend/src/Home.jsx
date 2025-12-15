import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useAuth } from "./AuthContext.jsx";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

//https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg

import Carousel from "react-bootstrap/Carousel";

function Home() {
  const [songs, setSongs] = useState(null);
  const [error, setError] = useState(null);
  const [searchParams, setParams] = useSearchParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:8081/`)
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setSongs(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [searchParams]);

  const { user } = useAuth();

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

  const chunks = [];
  for (let i = 0; i < songs.length; i += 3) {
    chunks.push(songs.slice(i, i + 3));
  }

  const favoriteSongs = songs.filter(
    (song) => song.favorites && song.favorites.includes(user.id) // or user.email or user.username
  );

  const favChunks = [];
  for (let i = 0; i < favoriteSongs.length; i += 3) {
    favChunks.push(favoriteSongs.slice(i, i + 3));
  }

  return (
    <>
      <div>
        <h1
          className="text-center"
          style={{ marginTop: "50px", fontWeight: "bold" }}
        >
          Welcome to the Many Musics Archive
        </h1>
      </div>
      <h2 style={{ marginTop: "50px" }}>Recently Released</h2>
      <Carousel
        data-bs-theme="dark"
        style={{
          marginTop: "10px",
          marginBottom: "50px",
          background: "#494d54",
        }}
      >
        {chunks.map((chunk, index) => (
          <Carousel.Item key={index} interval={10000}>
            <Container fluid>
              <Row>
                {chunk.map((song) => (
                  <Col key={song.id}>
                    <Card
                      className="text-center mx-auto d-block"
                      style={{ width: "20rem", display: "flex" }}
                    >
                      <Card.Img
                        style={{ width: "100px", height: "100px" }}
                        variant="top"
                        src={
                          song.image ||
                          "https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg"
                        }
                      />
                      <Card.Body>
                        <Card.Title>
                          {song.title || "Unknown Song Name"}
                        </Card.Title>
                        <Card.Text>{song.description}</Card.Text>
                        <Button variant="primary" href={`/details/${song.id}`}>
                          View Info
                        </Button>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Container>
          </Carousel.Item>
        ))}
      </Carousel>

      <h2 style={{ marginTop: "50px" }}>Your Favorites</h2>
      {!user ? (
        <div>
          <p style={{ textAlign: "center" }}>
            Please log in to view your favorite songs.
          </p>
        </div>
      ) : (
        <>
          {favoriteSongs.length === 0 ? (
            <p style={{ textAlign: "center" }}>
              You have no favorite songs yet. Go to its details page to
              favorite!
            </p>
          ) : (
            <Carousel
              data-bs-theme="dark"
              style={{
                marginTop: "10px",
                marginBottom: "50px",
                background: "#494d54",
              }}
            >
              {favChunks.map((chunk, index) => (
                <Carousel.Item key={index} interval={10000}>
                  <Container fluid>
                    <Row>
                      {chunk.map((song) => (
                        <Col key={song.id}>
                          <Card
                            className="text-center mx-auto d-block"
                            style={{ width: "20rem", display: "flex" }}
                          >
                            <Card.Img
                              style={{ width: "100px", height: "100px" }}
                              variant="top"
                              src={
                                song.image ||
                                "https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg"
                              }
                            />
                            <Card.Body>
                              <Card.Title>
                                {song.title || "Unknown Song Name"}
                              </Card.Title>
                              <Card.Text>{song.description}</Card.Text>
                              <Button
                                variant="primary"
                                href={`/details/${song.id}`}
                              >
                                View Info
                              </Button>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  </Container>
                </Carousel.Item>
              ))}
            </Carousel>
          )}
        </>
      )}

      <h2 style={{ marginTop: "50px" }}>Your Playlists</h2>
      <Carousel
        data-bs-theme="dark"
        style={{
          marginTop: "10px",
          marginBottom: "50px",
          background: "#494d54",
        }}
      >
        <Carousel.Item interval={10000}>
          <Container fluid>
            <Row>
              <Col>
                <Card
                  className="text-center mx-auto d-block"
                  style={{ width: "20rem", display: "flex" }}
                >
                  <Card.Img
                    style={{ width: "100px", height: "100px" }}
                    variant="top"
                    src="https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg"
                  />
                  <Card.Body>
                    <Card.Title>Song Title</Card.Title>
                    <Card.Text>
                      This is where a brief song description would be!
                    </Card.Text>
                    <Button variant="primary">View Info</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col>
                <Card
                  className="text-center mx-auto d-block"
                  style={{ width: "20rem", display: "flex" }}
                >
                  <Card.Img
                    style={{ width: "100px", height: "100px" }}
                    variant="top"
                    src="https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg"
                  />
                  <Card.Body>
                    <Card.Title>Song Title</Card.Title>
                    <Card.Text>
                      This is where a brief song description would be!
                    </Card.Text>
                    <Button variant="primary">View Info</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col>
                <Card
                  className="text-center mx-auto d-block"
                  style={{ width: "20rem", display: "flex" }}
                >
                  <Card.Img
                    style={{ width: "100px", height: "100px" }}
                    variant="top"
                    src="https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg"
                  />
                  <Card.Body>
                    <Card.Title>Song Title</Card.Title>
                    <Card.Text>
                      This is where a brief song description would be!
                    </Card.Text>
                    <Button variant="primary">View Info</Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </Carousel.Item>

        <Carousel.Item interval={10000}>
          <Container fluid>
            <Row>
              <Col>
                <Card
                  className="text-center mx-auto d-block"
                  style={{ width: "20rem", display: "flex" }}
                >
                  <Card.Img
                    style={{ width: "100px", height: "100px" }}
                    variant="top"
                    src="https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg"
                  />
                  <Card.Body>
                    <Card.Title>Song Title</Card.Title>
                    <Card.Text>
                      This is where a brief song description would be!
                    </Card.Text>
                    <Button variant="primary">View Info</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col>
                <Card
                  className="text-center mx-auto d-block"
                  style={{ width: "20rem", display: "flex" }}
                >
                  <Card.Img
                    style={{ width: "100px", height: "100px" }}
                    variant="top"
                    src="https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg"
                  />
                  <Card.Body>
                    <Card.Title>Song Title</Card.Title>
                    <Card.Text>
                      This is where a brief song description would be!
                    </Card.Text>
                    <Button variant="primary">View Info</Button>
                  </Card.Body>
                </Card>
              </Col>
              <Col>
                <Card
                  className="text-center mx-auto d-block"
                  style={{ width: "20rem", display: "flex" }}
                >
                  <Card.Img
                    style={{ width: "100px", height: "100px" }}
                    variant="top"
                    src="https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg"
                  />
                  <Card.Body>
                    <Card.Title>Song Title</Card.Title>
                    <Card.Text>
                      This is where a brief song description would be!
                    </Card.Text>
                    <Button variant="primary">View Info</Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        </Carousel.Item>
      </Carousel>
    </>
  );
}

export default Home;
