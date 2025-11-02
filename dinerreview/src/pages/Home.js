import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Container className="mt-5">
      <Row className="mb-5 text-center">
        <Col>
          <h1>Welcome to DineReview 🍽️</h1>
          <p>Your go-to platform to discover, review, and share restaurants in Lesotho!</p>
          <Button as={Link} to="/browse" variant="primary" size="lg">
            Explore Restaurants
          </Button>
        </Col>
      </Row>

      <Row>
        <Col md={4} className="mb-3">
          <Card className="shadow-sm text-center p-3">
            <h3>🍴 Discover</h3>
            <p>Find top restaurants in Maseru and across Lesotho.</p>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="shadow-sm text-center p-3">
            <h3>📝 Review</h3>
            <p>Share your experience and help others choose the best dining spots.</p>
          </Card>
        </Col>
        <Col md={4} className="mb-3">
          <Card className="shadow-sm text-center p-3">
            <h3>🌟 Share</h3>
            <p>Let your friends know about amazing dishes and restaurants.</p>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
