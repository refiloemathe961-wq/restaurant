import React, { useState } from "react";
import { Card, Button, Form } from "react-bootstrap";
import { auth, db } from "../firebase";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";

export default function ReviewCard({ review }) {
  const user = auth.currentUser;
  const isAuthor = user && review.userId === user.uid;

  const [isEditing, setIsEditing] = useState(false);
  const [newComment, setNewComment] = useState(review.comment);
  const [newRating, setNewRating] = useState(review.rating);

  // 🔹 Update review in Firestore
  const handleUpdate = async () => {
    const reviewRef = doc(db, "reviews", review.id);
    await updateDoc(reviewRef, {
      comment: newComment,
      rating: newRating,
      date: new Date(),
    });
    setIsEditing(false);
  };

  // 🔹 Delete review from Firestore
  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      await deleteDoc(doc(db, "reviews", review.id));
    }
  };

  return (
    <Card className="mb-3 shadow-sm">
      <Card.Body>
        {isEditing ? (
          <>
            <Form.Group className="mb-2">
              <Form.Label>Rating</Form.Label>
              <Form.Select
                value={newRating}
                onChange={(e) => setNewRating(Number(e.target.value))}
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} ⭐
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Comment</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
            </Form.Group>

            <Button variant="success" size="sm" onClick={handleUpdate}>
              Save
            </Button>{" "}
            <Button variant="secondary" size="sm" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <>
            <Card.Title>⭐ {review.rating} / 5</Card.Title>
            <Card.Text>{review.comment}</Card.Text>
            <small className="text-muted">
              by {review.userName || "Anonymous"} on{" "}
              {review.date ? new Date(review.date.seconds * 1000).toLocaleDateString() : ""}
            </small>
            {isAuthor && (
              <div className="mt-2">
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </Button>{" "}
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={handleDelete}
                >
                  Delete
                </Button>
              </div>
            )}
          </>
        )}
      </Card.Body>
    </Card>
  );
}
