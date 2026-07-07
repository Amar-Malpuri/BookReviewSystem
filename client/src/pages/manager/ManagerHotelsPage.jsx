import React, { useEffect, useState } from "react";
import { Container, Card, Button, Table, Spinner, Alert, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FiPlus, FiRefreshCw, FiHome } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { getHotelsByManager } from "../../services/hotelService";

const statusVariant = (status) => {
  switch ((status || "").toUpperCase()) {
    case "APPROVED":
      return "success";
    case "REJECTED":
      return "danger";
    case "PENDING":
    default:
      return "warning";
  }
};

const ManagerHotelsPage = () => {
  const { user } = useAuth(); // expecting { id, name, role }
  const navigate = useNavigate();

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadHotels = async () => {
    if (!user?.id) return;
    try {
      setLoading(true);
      setError("");
      const data = await getHotelsByManager(user.id);
      setHotels(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load your hotels. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHotels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="mb-0">My Hotels</h2>
          <small className="text-muted">
            Manage hotels linked to your manager account.
          </small>
        </div>
        <div className="d-flex gap-2">
          <Button
            variant="outline-secondary"
            onClick={() => navigate("/")}
            size="sm"
          >
            <FiHome className="me-1" />
            Home
          </Button>
          <Button
            variant="outline-primary"
            onClick={loadHotels}
            size="sm"
          >
            <FiRefreshCw className="me-1" />
            Refresh
          </Button>
          <Button
            variant="primary"
            onClick={() => navigate("/manager/hotels/new")}
          >
            <FiPlus className="me-2" />
            Add New Hotel
          </Button>
        </div>
      </div>

      <Card className="shadow-sm">
        <Card.Body>
          {loading && (
            <div className="text-center py-4">
              <Spinner animation="border" />
            </div>
          )}

          {!loading && error && (
            <Alert variant="danger" className="mb-0">
              {error}
            </Alert>
          )}

          {!loading && !error && hotels.length === 0 && (
            <div className="text-center py-4 text-muted">
              You have not added any hotels yet.
              <div className="mt-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate("/manager/hotels/new")}
                >
                  <FiPlus className="me-2" />
                  Add your first hotel
                </Button>
              </div>
            </div>
          )}

          {!loading && !error && hotels.length > 0 && (
            <div className="table-responsive">
              <Table hover className="align-middle mb-0">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Hotel Name</th>
                    <th>Location</th>
                    <th>Address</th>
                    <th>Status</th>
                    <th>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {hotels.map((hotel, index) => (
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

export default ManagerHotelsPage;