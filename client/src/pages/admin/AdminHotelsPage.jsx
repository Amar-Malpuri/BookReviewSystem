import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Container,
  Card,
  Table,
  Spinner,
  Alert,
  Badge,
  Button,
  ButtonGroup,
  Row,
  Col,
} from "react-bootstrap";
import { FiRefreshCw, FiCheck, FiX } from "react-icons/fi";
import { getHotelsForAdmin, updateHotelStatus } from "../../services/hotelService";

const statusVariant = (status) => {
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

const AdminHotelsPage = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [filter, setFilter] = useState("ALL");

  const loadHotels = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getHotelsForAdmin();
      setHotels(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load hotels. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHotels();
  }, [loadHotels]);

  const counts = useMemo(() => {
    const acc = { total: hotels.length, PENDING: 0, APPROVED: 0, REJECTED: 0 };
    hotels.forEach((h) => {
      if (h.status && acc[h.status] !== undefined) {
        acc[h.status] += 1;
      }
    });
    return acc;
  }, [hotels]);

  const filteredHotels =
    filter === "ALL" ? hotels : hotels.filter((h) => h.status === filter);

  const handleStatusChange = async (hotelId, status) => {
    setError("");
    setInfo("");
    setUpdatingId(hotelId);
    try {
      const msg = await updateHotelStatus(hotelId, status);
      setInfo(typeof msg === "string" ? msg : "Hotel status updated.");
      await loadHotels();
    } catch (err) {
      console.error(err);
      const backendMessage =
        err?.response?.data?.message || err?.response?.data || "";
      setError(
        backendMessage || "Failed to update status. Please try again."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="mb-0">All Hotels</h2>
          <small className="text-muted">
            View and manage all hotels across the platform.
          </small>
        </div>
        <div className="d-flex align-items-center gap-2">
          <ButtonGroup size="sm" className="me-2">
            <Button
              variant={filter === "ALL" ? "primary" : "outline-primary"}
              onClick={() => setFilter("ALL")}
            >
              All ({counts.total})
            </Button>
            <Button
              variant={filter === "PENDING" ? "warning" : "outline-warning"}
              onClick={() => setFilter("PENDING")}
            >
              Pending ({counts.PENDING})
            </Button>
            <Button
              variant={filter === "APPROVED" ? "success" : "outline-success"}
              onClick={() => setFilter("APPROVED")}
            >
              Approved ({counts.APPROVED})
            </Button>
            <Button
              variant={filter === "REJECTED" ? "danger" : "outline-danger"}
              onClick={() => setFilter("REJECTED")}
            >
              Rejected ({counts.REJECTED})
            </Button>
          </ButtonGroup>

          <Button variant="outline-primary" size="sm" onClick={loadHotels}>
            <FiRefreshCw className="me-1" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Summary row */}
      <Row className="mb-3 g-3">
        <Col md={3}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <div className="text-muted small">Total Hotels</div>
              <div className="fs-4 fw-semibold">{counts.total}</div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <div className="text-muted small">Pending</div>
              <div className="fs-4 fw-semibold text-warning">
                {counts.PENDING}
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <div className="text-muted small">Approved</div>
              <div className="fs-4 fw-semibold text-success">
                {counts.APPROVED}
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <div className="text-muted small">Rejected</div>
              <div className="fs-4 fw-semibold text-danger">
                {counts.REJECTED}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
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

          {info && (
            <Alert
              variant="success"
              dismissible
              onClose={() => setInfo("")}
              className="mb-3"
            >
              {info}
            </Alert>
          )}

          {loading && (
            <div className="text-center py-4">
              <Spinner animation="border" />
            </div>
          )}

          {!loading && filteredHotels.length === 0 && (
            <div className="text-center py-4 text-muted">
              No hotels found for selected filter.
            </div>
          )}

          {!loading && filteredHotels.length > 0 && (
            <div className="table-responsive">
              <Table hover className="align-middle mb-0">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Hotel</th>
                    <th>Location</th>
                    <th>Address</th>
                    <th>Status</th>
                    <th>Rating</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHotels.map((hotel, index) => (
                    <tr key={hotel.id || index}>
                      <td>{index + 1}</td>
                      <td className="fw-semibold">{hotel.name}</td>
                      <td>{hotel.location}</td>
                      <td>{hotel.address}</td>
                      <td>
                        <Badge bg={statusVariant(hotel.status)}>
                          {hotel.status}
                        </Badge>
                      </td>
                      <td>{hotel.rating ?? "-"}</td>
                      <td className="text-end">
                        <Button
                          variant="outline-success"
                          size="sm"
                          className="me-2"
                          disabled={
                            updatingId === hotel.id ||
                            hotel.status === "APPROVED"
                          }
                          onClick={() =>
                            handleStatusChange(hotel.id, "APPROVED")
                          }
                        >
                          <FiCheck className="me-1" />
                          Approve
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          disabled={
                            updatingId === hotel.id ||
                            hotel.status === "REJECTED"
                          }
                          onClick={() =>
                            handleStatusChange(hotel.id, "REJECTED")
                          }
                        >
                          <FiX className="me-1" />
                          Reject
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AdminHotelsPage;
