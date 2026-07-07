import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Card, Row, Col, Spinner, Alert, Table, Badge } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { getHotelsByManager } from "../services/hotelService";
import { getRoomsByHotel } from "../services/roomService";
import { getBookingsByHotel } from "../services/bookingService";
import { FiHome, FiBookmark, FiAlertCircle } from "react-icons/fi";
import { BsDoorClosed } from "react-icons/bs";

const hotelStatusVariant = (status) => {
  switch (status) {
    case "APPROVED":
      return "success";
    case "PENDING":
      return "warning";
    case "REJECTED":
      return "danger";
    default:
      return "secondary";
  }
};

const ManagerDashboard = () => {
  const { user } = useAuth(); // MANAGER

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [hotels, setHotels] = useState([]);
  const [hotelStats, setHotelStats] = useState([]);

  const loadDashboard = useCallback(async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      setError("");

      // 1) Manager's hotels
      const hotelData = await getHotelsByManager(user.id);
      const hotelsArray = Array.isArray(hotelData) ? hotelData : [];
      setHotels(hotelsArray);

      // 2) For each hotel: rooms + bookings
      const statsPromises = hotelsArray.map(async (h) => {
        const [roomsRes, bookingsRes] = await Promise.all([
          getRoomsByHotel(h.id),
          getBookingsByHotel(h.id),
        ]);

        const rooms = Array.isArray(roomsRes) ? roomsRes : [];
        const bookings = Array.isArray(bookingsRes) ? bookingsRes : [];

        const totalRooms = rooms.length;
        const availableRooms = rooms.filter((r) => r.availability).length;
        const occupiedRooms = Math.max(totalRooms - availableRooms, 0);

        const activeBookings = bookings.filter(
          (b) => b.status === "BOOKED"
        ).length;
        const completedBookings = bookings.filter(
          (b) => b.status === "COMPLETED"
        ).length;

        return {
          hotelId: h.id,
          totalRooms,
          availableRooms,
          occupiedRooms,
          activeBookings,
          completedBookings,
        };
      });

      const stats = await Promise.all(statsPromises);
      setHotelStats(stats);
    } catch (err) {
      console.error(err);
      setError("Failed to load dashboard data. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const totals = useMemo(() => {
    const acc = {
      hotels: hotels.length,
      rooms: 0,
      occupied: 0,
      activeBookings: 0,
    };

    hotelStats.forEach((s) => {
      acc.rooms += s.totalRooms;
      acc.occupied += s.occupiedRooms;
      acc.activeBookings += s.activeBookings;
    });

    return acc;
  }, [hotels, hotelStats]);

  const getStatsForHotel = (hotelId) =>
    hotelStats.find((s) => s.hotelId === hotelId) || {
      totalRooms: 0,
      availableRooms: 0,
      occupiedRooms: 0,
      activeBookings: 0,
      completedBookings: 0,
    };

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="mb-0">Manager Dashboard</h2>
          <small className="text-muted">
            Overview of your hotels, rooms, and bookings.
          </small>
        </div>
      </div>

      {error && (
        <Alert
          variant="danger"
          dismissible
          onClose={() => setError("")}
          className="mb-3"
        >
          {error}
        </Alert>
      )}

      {/* Summary cards */}
      <Row className="mb-4 g-3">
        <Col md={3}>
          <Card className="h-100 shadow-sm border-0">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="me-3">
                  <FiHome size={24} />
                </div>
                <div>
                  <div className="text-muted small">Total Hotels</div>
                  <div className="fs-4 fw-semibold">{totals.hotels}</div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="h-100 shadow-sm border-0">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="me-3">
                  <BsDoorClosed size={24} />
                </div>
                <div>
                  <div className="text-muted small">Total Rooms</div>
                  <div className="fs-4 fw-semibold">{totals.rooms}</div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="h-100 shadow-sm border-0">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="me-3">
                  <FiAlertCircle size={24} />
                </div>
                <div>
                  <div className="text-muted small">Occupied Rooms</div>
                  <div className="fs-4 fw-semibold">{totals.occupied}</div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="h-100 shadow-sm border-0">
            <Card.Body>
              <div className="d-flex align-items-center">
                <div className="me-3">
                  <FiBookmark size={24} />
                </div>
                <div>
                  <div className="text-muted small">Active Bookings</div>
                  <div className="fs-4 fw-semibold">
                    {totals.activeBookings}
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Per-hotel table */}
      <Card className="shadow-sm">
        <Card.Body>
          <h5 className="mb-3">Hotels & Room Occupancy</h5>
          {hotels.length === 0 ? (
            <Alert variant="info" className="mb-0">
              You do not have any hotels yet.
            </Alert>
          ) : (
            <Table hover responsive className="align-middle mb-0">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Hotel</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Total Rooms</th>
                  <th>Available</th>
                  <th>Occupied</th>
                  <th>Active Bookings</th>
                  <th>Completed</th>
                </tr>
              </thead>
              <tbody>
                {hotels.map((h, index) => {
                  const stats = getStatsForHotel(h.id);
                  return (
                    <tr key={h.id || index}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">{h.name}</td>
                      <td>{h.location}</td>
                      <td>
                        <Badge bg={hotelStatusVariant(h.status)}>
                          {h.status}
                        </Badge>
                      </td>
                      <td>{stats.totalRooms}</td>
                      <td>{stats.availableRooms}</td>
                      <td>{stats.occupiedRooms}</td>
                      <td>{stats.activeBookings}</td>
                      <td>{stats.completedBookings}</td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default ManagerDashboard;
