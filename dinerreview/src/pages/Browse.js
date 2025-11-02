import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Browse() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    fetch("/data/restaurants.json")
      .then((res) => res.json())
      .then((data) => setRestaurants(data))
      .catch((err) => console.error("Error loading restaurants:", err));
  }, []);

  return (
    <Container className="mt-4">
      <h2 className="mb-4 text-center">Browse Restaurants in Lesotho</h2>
      <Row>
        {restaurants.length === 0 ? (
          <p className="text-center">No restaurants available.</p>
        ) : (
          restaurants.map((r) => (
            <Col md={4} key={r.id} className="mb-4">
              <Card className="shadow-sm h-100">
              <Card.Img
  variant="top"
  src={r.image_url}
  alt={r.name}
  onError={(e) => (e.target.src = "https://via.placeholder.com/400x200?text=No+Image")}
  style={{ height: "200px", objectFit: "cover" }}
/>

                <Card.Body>
                  <Card.Title>{r.name}</Card.Title>
                  <Card.Text>
                    📍 {r.address}, {r.city} <br />
                    🍽️ {r.category}
                  </Card.Text>
                  <Button as={Link} to={`/restaurant/${r.id}`} variant="primary">
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
}
