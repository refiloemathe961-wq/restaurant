import React from "react";
import { auth } from "../firebase";
import { Container, Card } from "react-bootstrap";

export default function Profile() {
  const user = auth.currentUser;

  return (
    <Container className="mt-5 text-center">
      {user ? (
        <Card className="p-4 shadow-sm">
          <h3>👤 Profile</h3>
          <p><strong>Email:</strong> {user.email}</p>
          <p>Welcome back! You can view or edit your reviews below (feature coming soon).</p>
        </Card>
      ) : (
        <p>Please log in to view your profile.</p>
      )}
    </Container>
  );
}
