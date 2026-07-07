import React from "react";
import { Row, Col, Button, Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import { BsShieldCheck, BsWifi, BsCreditCard } from "react-icons/bs";

const Home = () => {
  return (
    <Row className="align-items-center">
      <Col md={6} className="mb-4">
        <h1 className="fw-bold mb-3">Find your perfect stay</h1>
        <p className="text-muted mb-4">
          Discover comfortable and verified stays with clear facilities, reviews
          and simple bookings.
        </p>
        <Button as={Link} to="/hotels" variant="primary">
          Browse Hotels
        </Button>
      </Col>
      <Col md={6}>
        <Card className="shadow-sm">
          <Card.Body>
            <h5 className="fw-semibold mb-3">Why choose BookMyStay?</h5>
            <ul className="list-unstyled mb-0 text-muted">
              <li className="mb-2 d-flex align-items-center gap-2">
                <BsShieldCheck /> Verified hotels and managers
              </li>
              <li className="mb-2 d-flex align-items-center gap-2">
                <BsWifi /> Facilities like Wi-Fi, parking, breakfast and more
              </li>
              <li className="d-flex align-items-center gap-2">
                <BsCreditCard /> Transparent prices and simple booking flow
              </li>
            </ul>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default Home;
