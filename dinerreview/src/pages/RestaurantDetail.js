import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Container, Card, Button, Form } from "react-bootstrap";
import { db, auth } from "../firebase";
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { FaStar } from "react-icons/fa";

export default function RestaurantDetail() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");
  const [rating, setRating] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const user = auth.currentUser;

  useEffect(() => {
    fetch("/data/restaurants.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((r) => String(r.id) === String(id));
        setRestaurant(found);
      });
  }, [id]);

  useEffect(() => {
    const q = query(collection(db, "reviews"), where("restaurantId", "==", id));
    const unsub = onSnapshot(q, (snapshot) => {
      const rev = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setReviews(rev);
    });
    return () => unsub();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert("Please log in first.");
    if (!newReview.trim()) return alert("Please enter your review.");

    if (editingId) {
      const ref = doc(db, "reviews", editingId);
      await updateDoc(ref, { text: newReview, rating });
      setEditingId(null);
    } else {
      await addDoc(collection(db, "reviews"), {
        restaurantId: id,
        userId: user.uid,
        userEmail: user.email,
        text: newReview,
        rating,
        createdAt: new Date(),
      });
    }

    setNewReview("");
    setRating(0);
  };

  const handleDelete = async (reviewId) => {
    if (window.confirm("Delete this review?")) {
      await deleteDoc(doc(db, "reviews", reviewId));
    }
  };

  const handleEdit = (review) => {
    setNewReview(review.text);
    setRating(review.rating);
    setEditingId(review.id);
  };

  if (!restaurant) return <p>Loading restaurant details...</p>;

  return (
    <Container className="mt-4">
      <Card className="mb-4 shadow-sm">
        <Card.Img
          variant="top"
          src={restaurant.image_url || "https://via.placeholder.com/800x400"}
        />
        <Card.Body>
          <Card.Title>{restaurant.name}</Card.Title>
          <Card.Text>
            📍 {restaurant.address}, {restaurant.city} <br />
            🍽️ Category: {restaurant.category} <br />
            💺 Capacity: {restaurant.capacity}
          </Card.Text>
        </Card.Body>
      </Card>

      {/* ⭐ Review Form */}
      <Card className="p-3 mb-4 shadow-sm">
        <h5>{editingId ? "Edit Your Review" : "Leave a Review"}</h5>
        <Form onSubmit={handleSubmit}>
          <div className="mb-3">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                size={25}
                color={i < rating ? "#ffc107" : "#e4e5e9"}
                style={{ cursor: "pointer" }}
                onClick={() => setRating(i + 1)}
              />
            ))}
          </div>
          <Form.Control
            as="textarea"
            rows={3}
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            placeholder="Write your review..."
          />
          <Button type="submit" className="mt-3" variant="primary">
            {editingId ? "Update Review" : "Post Review"}
          </Button>
          {editingId && (
            <Button
              className="mt-3 ms-2"
              variant="secondary"
              onClick={() => {
                setEditingId(null);
                setNewReview("");
                setRating(0);
              }}
            >
              Cancel
            </Button>
          )}
        </Form>
      </Card>

      {/* ⭐ Review List */}
      <h5>Reviews</h5>
      {reviews.length === 0 ? (
        <p>No reviews yet. Be the first to share your experience!</p>
      ) : (
        reviews.map((r) => (
          <Card key={r.id} className="mb-3 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <strong>{r.userEmail}</strong>
                <div>
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      size={20}
                      color={i < r.rating ? "#ffc107" : "#e4e5e9"}
                    />
                  ))}
                </div>
              </div>
              <p className="mt-2">{r.text}</p>
              {user && user.uid === r.userId && (
                <>
                  <Button
                    size="sm"
                    variant="outline-primary"
                    className="me-2"
                    onClick={() => handleEdit(r)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => handleDelete(r.id)}
                  >
                    Delete
                  </Button>
                </>
              )}
            </Card.Body>
          </Card>
        ))
      )}
    </Container>
  );
}
