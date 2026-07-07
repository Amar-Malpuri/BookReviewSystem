// src/pages/HotelList.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  Row,
  Col,
  Card,
  Spinner,
  Alert,
  Badge,
  Button,
  Form,
  ListGroup,
} from "react-bootstrap";
import { Link } from "react-router-dom";
import { getApprovedHotels } from "../services/hotelService";
import { getFacilitiesByHotel } from "../services/facilityService";
import { FiMapPin, FiFilter, FiRefreshCw } from "react-icons/fi";

const HotelList = () => {
  const [hotels, setHotels] = useState([]); // each: { ...hotel, facilities: [] }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Filter states
  const [searchText, setSearchText] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedFacilities, setSelectedFacilities] = useState(new Set());
  const [minRating, setMinRating] = useState("");

  const [refreshing, setRefreshing] = useState(false);

  const loadHotels = async () => {
    try {
      setLoading(true);
      setError("");

      const hotelsData = await getApprovedHotels();

      // Attach facilities per hotel (one extra call per hotel)
      const hotelsWithFacilities = await Promise.all(
        (hotelsData || []).map(async (h) => {
          try {
            const facs = await getFacilitiesByHotel(h.id);
            return { ...h, facilities: facs || [] };
          } catch (e) {
            console.error("Failed to load facilities for hotel", h.id, e);
            return { ...h, facilities: [] };
          }
        })
      );

      setHotels(hotelsWithFacilities);
    } catch (err) {
      console.error(err);
      setError("Failed to load hotels. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadHotels();
  }, []);

  // Build sidebar data: unique locations + unique facilities
  const { locations, facilitiesOptions } = useMemo(() => {
    const locationSet = new Map(); // location -> count
    const facilitySet = new Set();

    hotels.forEach((h) => {
      if (h.location) {
        locationSet.set(h.location, (locationSet.get(h.location) || 0) + 1);
      }
      (h.facilities || []).forEach((f) => {
        const name = f.name || f.facilityName;
        if (name) facilitySet.add(name);
      });
    });

    return {
      locations: Array.from(locationSet.entries()) // [ [loc, count], ... ]
        .sort((a, b) => a[0].localeCompare(b[0])),
      facilitiesOptions: Array.from(facilitySet).sort(),
    };
  }, [hotels]);

  // Apply filters
  const filteredHotels = useMemo(() => {
    return hotels.filter((h) => {
      const text = searchText.trim().toLowerCase();

      // 1) Search text filter (name / location / address)
      const matchesSearch =
        !text ||
        `${h.name ?? ""} ${h.location ?? ""} ${h.address ?? ""}`
          .toLowerCase()
          .includes(text);

      // 2) Location filter
      const matchesLocation =
        !selectedLocation || h.location === selectedLocation;

      // 3) Facilities filter (hotel must include all selected facilities)
      const selectedFacs = Array.from(selectedFacilities);
      const matchesFacilities =
        selectedFacs.length === 0 ||
        selectedFacs.every((sel) =>
          (h.facilities || []).some(
            (f) => (f.name || f.facilityName) === sel
          )
        );

      // 4) Rating filter
      const ratingNum = h.rating ?? 0;
      const minRatingNum = minRating ? Number(minRating) : 0;
      const matchesRating = ratingNum >= minRatingNum;

      return (
        matchesSearch && matchesLocation && matchesFacilities && matchesRating
      );
    });
  }, [hotels, searchText, selectedLocation, selectedFacilities, minRating]);

  const toggleFacility = (facilityName) => {
    setSelectedFacilities((prev) => {
      const next = new Set(prev);
      if (next.has(facilityName)) next.delete(facilityName);
      else next.add(facilityName);
      return next;
    });
  };

  const clearFilters = () => {
    setSearchText("");
    setSelectedLocation("");
    setSelectedFacilities(new Set());
    setMinRating("");
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadHotels();
  };

  if (loading && !refreshing) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (!loading && error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  if (!loading && hotels.length === 0) {
    return (
      <>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="mb-0">Available Hotels</h2>
          <Button
            variant="outline-primary"
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <FiRefreshCw className="me-1" />
            {refreshing ? "Refreshing..." : "Refresh"}
          </Button>
        </div>
        <Alert variant="info">No hotels available right now.</Alert>
      </>
    );
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0 d-flex align-items-center gap-2">
          <FiFilter />
          <span>Browse Hotels</span>
        </h2>
        <div className="d-flex gap-2">
          <Button
            variant="outline-secondary"
            size="sm"
            onClick={clearFilters}
          >
            Clear Filters
          </Button>
          <Button
            variant="outline-primary"
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <FiRefreshCw className="me-1" />
            {refreshing ? "Refreshing..." : "Refresh"}
          </Button>
        </div>
      </div>

      <Row>
        {/* Sidebar */}
        <Col md={3} className="mb-4">
          <Card className="shadow-sm mb-3">
            <Card.Body>
              <Form.Group className="mb-3">
                <Form.Label>Search</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Search by name or city"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Minimum rating</Form.Label>
                <Form.Select
                  value={minRating}
                  onChange={(e) => setMinRating(e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="4">4.0+</option>
                  <option value="3">3.0+</option>
                  <option value="2">2.0+</option>
                  <option value="1">1.0+</option>
                </Form.Select>
              </Form.Group>
            </Card.Body>
          </Card>

          <Card className="shadow-sm mb-3">
            <Card.Header className="d-flex align-items-center gap-2">
              <FiMapPin />
              <span>Locations</span>
            </Card.Header>
            <Card.Body className="p-0">
              <ListGroup variant="flush" style={{ maxHeight: 260, overflowY: "auto" }}>
                <ListGroup.Item
                  action
                  active={selectedLocation === ""}
                  onClick={() => setSelectedLocation("")}
                >
                  All locations
                </ListGroup.Item>
                {locations.map(([loc, count]) => (
                  <ListGroup.Item
                    key={loc}
                    action
                    active={selectedLocation === loc}
                    onClick={() =>
                      setSelectedLocation(
                        selectedLocation === loc ? "" : loc
                      )
                    }
                  >
                    <div className="d-flex justify-content-between">
                      <span>{loc}</span>
                      <Badge bg="light" text="dark">
                        {count}
                      </Badge>
                    </div>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>

          {facilitiesOptions.length > 0 && (
            <Card className="shadow-sm">
              <Card.Header>
                Services / Facilities
              </Card.Header>
              <Card.Body
                style={{ maxHeight: 260, overflowY: "auto" }}
                className="pt-2"
              >
                {facilitiesOptions.map((name) => (
                  <Form.Check
                    type="checkbox"
                    id={`facility-${name}`}
                    key={name}
                    label={name}
                    className="mb-1"
                    checked={selectedFacilities.has(name)}
                    onChange={() => toggleFacility(name)}
                  />
                ))}
              </Card.Body>
            </Card>
          )}
        </Col>

        {/* Results */}
        <Col md={9}>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="text-muted small">
              Showing <strong>{filteredHotels.length}</strong> of{" "}
              <strong>{hotels.length}</strong> hotels
              {selectedLocation && (
                <>
                  {" "}in <strong>{selectedLocation}</strong>
                </>
              )}
            </div>
          </div>

          {filteredHotels.length === 0 ? (
            <Alert variant="info">
              No hotels match your filters. Try clearing some filters.
            </Alert>
          ) : (
            <Row>
              {filteredHotels.map((hotel) => (
                <Col md={6} lg={4} className="mb-4" key={hotel.id}>
                  <Card className="h-100 shadow-sm">
                    <Card.Img
                      variant="top"
                      src="https://via.placeholder.com/600x300?text=Hotel+Image"
                      alt={hotel.name}
                    />
                    <Card.Body>
                      <Card.Title className="mb-1">{hotel.name}</Card.Title>
                      <Card.Subtitle className="mb-2 text-muted d-flex align-items-center gap-1">
                        <FiMapPin size={14} />
                        <span>{hotel.location}</span>
                      </Card.Subtitle>
                      <Card.Text className="small text-truncate" style={{ maxWidth: "100%" }}>
                        {hotel.description || "No description available."}
                      </Card.Text>
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <Badge bg="success">
                          {hotel.rating ? hotel.rating.toFixed(1) : "No rating"}
                        </Badge>
                        <Button
                          as={Link}
                          to={`/hotels/${hotel.id}`}
                          variant="outline-primary"
                          size="sm"
                        >
                          View Details
                        </Button>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>
    </>
  );
};

export default HotelList;
