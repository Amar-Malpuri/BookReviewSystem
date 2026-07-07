import React, { useState } from "react";
import { Container, Card, Form, Button, Alert, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiCheckCircle } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";
import { createHotel } from "../../services/hotelService";

const AddHotelPage = () => {
  const { user } = useAuth(); // needs user.id (managerId)
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    location: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!user?.id) {
      setError("Manager ID not found. Please log in again.");
      return;
    }

    // basic client-side validation
    if (!formData.name || !formData.address || !formData.location) {
      setError("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      await createHotel({
        ...formData,
        managerId: user.id,
      });
      setSuccessMessage("Hotel created successfully. Waiting for admin approval.");
      // reset form
      setFormData({
        name: "",
        address: "",
        location: "",
        description: "",
      });
      // navigate to manager hotels after a short moment
      navigate("/manager/hotels");
    } catch (err) {
      console.error(err);
      const backendMessage =
        err?.response?.data?.message || err?.response?.data || "";
      setError(
        backendMessage || "Failed to create hotel. Please check the details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <Button
          variant="outline-secondary"
          size="sm"
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft className="me-1" />
          Back
        </Button>
        <h2 className="mb-0">Add New Hotel</h2>
        <div />
      </div>

      <Card className="shadow-sm">
        <Card.Body>
          {error && (
            <Alert variant="danger" onClose={() => setError("")} dismissible>
              {error}
            </Alert>
          )}

          {successMessage && (
            <Alert
              variant="success"
              onClose={() => setSuccessMessage("")}
              dismissible
            >
              <FiCheckCircle className="me-2" />
              {successMessage}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="hotelName">
              <Form.Label>Hotel Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter hotel name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="hotelLocation">
              <Form.Label>Location (City / Area)</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Goa, Calangute Beach"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="hotelAddress">
              <Form.Label>Address</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                placeholder="Enter full address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="hotelDescription">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                placeholder="Describe your property, nearby attractions, facilities, etc."
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
            </Form.Group>

            <div className="d-flex justify-content-end">
              <Button
                type="submit"
                variant="primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner
                      animation="border"
                      size="sm"
                      className="me-2"
                    />
                    Saving...
                  </>
                ) : (
                  "Create Hotel"
                )}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default AddHotelPage;