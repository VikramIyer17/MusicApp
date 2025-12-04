import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function Details() {
  return (
    <>
      <Container className="mt-3">
        <Card className="d-flex flex-row align-items-center">
          <Card.Img
            style={{ width: "500px", height: "500px" }}
            variant="left"
            src="https://www.boredpanda.com/blog/wp-content/uploads/2021/12/greatest-album-covers-2-61a880a6f2a36__700.jpg"
          />
          <Card.Body>
            <Card.Text>
              <h2>The Song's Name</h2>
              <p>Artist: The Beetles</p>
              <p>Genre: Pop</p>
              <p>Published: 1969</p>
              <p>
                This is the Beetle's Abbey Road picture. It was taken in 1969!
              </p>
              <a href="https://www.youtube.com/watch?v=k55FYtqtXXU">
                Take a listen!
              </a>
            </Card.Text>
            <Button variant="primary" href="/home">
              Edit Song Details
            </Button>
          </Card.Body>
        </Card>
      </Container>
      <Container className="mt-3">
        <Row>
          <Col>
            <Card>
              <Card.Body className="text-center">
                <Card.Title>Reviews</Card.Title>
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
                <Card.Title>Reviews</Card.Title>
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
                <Card.Title>Reviews</Card.Title>
                <Card.Text>
                  <p>"This is my last review!"</p>
                  <p>- Some guy</p>
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <Container className="d-flex justify-content-end">
        <Button className="mt-3 ms-auto" variant="primary" href="/home">
          Edit Reviews
        </Button>
      </Container>
      <Container className="d-flex justify-content-end">
        <Button className="mt-3 ms-auto" variant="primary" href="/home">
          Cycle Reviews
        </Button>
      </Container>
    </>
  );
}
export default Details;
