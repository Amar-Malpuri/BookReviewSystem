import React, { useEffect, useState, useCallback } from "react";
import { Card, Table, Spinner, Alert, Badge } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { getBookingsByCustomer } from "../services/bookingService";


const bookingStatusVariant = (status) => {
  switch (status) {
    case "COMPLETED":
      return "success";
    case "CANCELLED":
      return "danger";
    case "BOOKED":
    default:
      return "primary";
  }
};

const CustomerBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBookings = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getBookingsByCustomer(user.id);
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load bookings. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  // Now include loadBookings safely
  useEffect(() => {
    if (user?.id) {
      loadBookings();
    }
  }, [user?.id, loadBookings]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h3 className="mb-3">My Bookings</h3>

        {error && (
          <Alert
            variant="danger"
            onClose={() => setError("")}
            dismissible
            className="mb-3"
          >
            {error}
          </Alert>
        )}

        {bookings.length === 0 ? (
          <Alert variant="info" className="mb-0">
            You have no bookings yet.
          </Alert>
        ) : (
          <Table bordered hover responsive className="mb-0 align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Hotel</th>
                <th>Room</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b, index) => (
                <tr key={b.id}>
                  <td>{index + 1}</td>
                  <td>{b.hotelName}</td>
                  <td>{b.roomType}</td>
                  <td>{b.checkInDate}</td>
                  <td>{b.checkOutDate}</td>
                  <td>
                    <Badge bg={bookingStatusVariant(b.status)}>
                      {b.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card.Body>
    </Card>
  );
};

export default CustomerBookings;
