import React, { useState } from "react";
import { Form, Button } from "react-bootstrap";

/**
 * ReviewForm component — used to add/edit a review
 * Props:
 *   onSubmit: function to handle form submission
 *   initialData: optional object (for editing)
 */
export default function ReviewForm({ onSubmit, initialData = {} }) {
  const [rating, setRating] = useState(initialData.rating || 5);
  const [comment, setComment] = useState(initialData.comment || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ rating, comment });
    setComment("");
    setRating(5);
  };

  return (
    <Form onSubmit={handleSubmit} className="my-3">
      <Form.Group className="mb-2">
        <Form.Label>Rating</Form.Label>
        <Form.Select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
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
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your review..."
        />
      </Form.Group>

      <Button type="submit" variant="success">
        Submit Review
      </Button>
    </Form>
  );
}
