import React, { useEffect, useState, useCallback } from "react";
import {
  Card,
  Form,
  Spinner,
  Alert,
  Table,
  Badge,
  Row,
  Col,
} from "react-bootstrap";
import { useAuth } from "../../context/AuthContext";
import { getHotelsByManager } from "../../services/hotelService";
import { getBookingsByHotel } from "../../services/bookingService";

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

const ManagerHotelBookings = () => {
  const { user } = useAuth();

  const [hotels, setHotels] = useState([]);
  const [selectedHotelId, setSelectedHotelId] = useState("");
  const [bookings, setBookings] = useState([]);
  const [loadingHotels, setLoadingHotels] = useState(true);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [error, setError] = useState("");

  // Load manager's hotels
  const loadHotels = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoadingHotels(true);
      setError("");

      const data = await getHotelsByManager(user.id);
      const list = Array.isArray(data) ? data : [];
      setHotels(list);

      // Auto-select first hotel if none selected
      if (list.length > 0 && !selectedHotelId) {
        setSelectedHotelId(String(list[0].id));
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load your hotels. Please try again.");
    } finally {
      setLoadingHotels(false);
    }
  }, [user?.id, selectedHotelId]);

  // Load bookings for a hotel
  const loadBookings = useCallback(
    async (hotelIdParam) => {
      const hotelId = hotelIdParam ?? selectedHotelId;
      if (!hotelId) {
        setBookings([]);
        return;
      }

      try {
        setLoadingBookings(true);
        setError("");

        const data = await getBookingsByHotel(hotelId);
        setBookings(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        setError("Failed to load bookings for this hotel.");
      } finally {
        setLoadingBookings(false);
      }
    },
    [selectedHotelId]
  );

  // On mount / when manager changes
  useEffect(() => {
    if (user?.id) {
      loadHotels();
    }
  }, [user?.id, loadHotels]);

  // When selected hotel changes
  useEffect(() => {
    if (selectedHotelId) {
      loadBookings(selectedHotelId);
    } else {
      setBookings([]);
    }
  }, [selectedHotelId, loadBookings]);

  if (loadingHotels) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Row className="align-items-center mb-3">
          <Col md={6}>
            <h3 className="mb-0">Hotel Bookings</h3>
            <small className="text-muted">
              View bookings for your managed hotels.
            </small>
          </Col>
          <Col md={6} className="mt-3 mt-md-0">
            <Form.Group controlId="hotelSelect">
              <Form.Label className="mb-1">Select Hotel</Form.Label>
              <Form.Select
                value={selectedHotelId}
                onChange={(e) => setSelectedHotelId(e.target.value)}
              >
                {hotels.length === 0 && (
                  <option value="">No hotels assigned</option>
                )}
                {hotels.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} ({h.location})
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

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

        {loadingBookings ? (
          <div className="d-flex justify-content-center py-4">
            <Spinner animation="border" />
          </div>
        ) : bookings.length === 0 ? (
          <Alert variant="info" className="mb-0">
            No bookings for this hotel yet.
          </Alert>
        ) : (
          <Table bordered hover responsive className="mb-0 align-middle">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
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
                  <td>
                    {b.customerName}{" "}
                    <span className="text-muted small">
                      (ID: {b.customerId})
                    </span>
                  </td>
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

export default ManagerHotelBookings;
