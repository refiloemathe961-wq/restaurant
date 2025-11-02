import React, { useState, useEffect } from "react";
import { Container, Row, Col, Nav, Button, Modal, Form, ListGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { auth, firebaseCreateUser, firebaseSignIn, firebaseSignOut } from "../firebase";

export default function Layout({ children, restaurants }) {
  const [showModal, setShowModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => setUser(u));
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      if (isLogin) {
        await firebaseSignIn(auth, email, password);
      } else {
        await firebaseCreateUser(auth, email, password);
      }
      setShowModal(false);
      setEmail("");
      setPassword("");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleLogout = async () => {
    await firebaseSignOut(auth);
  };

  const topRestaurants = restaurants.slice(0, 5);
  const categories = [...new Set(restaurants.map(r => r.category))];

  return (
    <div className="d-flex flex-column min-vh-100">
      <header className="bg-primary text-white p-3">
        <Container className="d-flex justify-content-between">
          <h2>DineReview</h2>
          <div>
            {user ? (
              <>
                <span className="me-3">Hello, {user.email}</span>
                <Button variant="light" onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <Button variant="light" onClick={() => setShowModal(true)}>Login / Sign Up</Button>
            )}
          </div>
        </Container>
      </header>

      <Container fluid className="flex-grow-1 mt-3">
        <Row>
          <Col md={2} className="bg-light p-3 border-end">
            <h5>Dashboard</h5>
            <Nav className="flex-column mb-3">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/browse">Browse</Nav.Link>
              <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
            </Nav>

            <h6>Top Restaurants</h6>
            <ListGroup className="mb-3">
              {topRestaurants.map(r => (
                <ListGroup.Item key={r.id} action onClick={() => navigate(`/restaurant/${r.id}`)}>
                  {r.name}
                </ListGroup.Item>
              ))}
            </ListGroup>

            <h6>Categories</h6>
            <ListGroup>
              {categories.map(cat => (
                <ListGroup.Item key={cat} action onClick={() => setCategoryFilter(cat)}>
                  {cat}
                </ListGroup.Item>
              ))}
              <ListGroup.Item action onClick={() => setCategoryFilter("")}>All</ListGroup.Item>
            </ListGroup>
          </Col>

          <Col md={10} className="p-3">
            {children({ categoryFilter, search })}
          </Col>
        </Row>
      </Container>

      <footer className="bg-dark text-white text-center p-3 mt-auto">
        © 2025 DineReview. Made with ❤️ in Lesotho
      </footer>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{isLogin ? "Login" : "Sign Up"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </Form.Group>
            <Button type="submit" variant="primary">{isLogin ? "Login" : "Sign Up"}</Button>
            <Button variant="link" onClick={() => setIsLogin(!isLogin)} className="ms-2">
              {isLogin ? "Create Account" : "Already have one?"}
            </Button>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
}
