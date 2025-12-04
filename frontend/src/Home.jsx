import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

//https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg

import Carousel from "react-bootstrap/Carousel";

function Home() {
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

      <h2 style={{ marginTop: "50px" }}>Your Favorites</h2>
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
