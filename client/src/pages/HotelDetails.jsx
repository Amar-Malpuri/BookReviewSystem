import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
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
} from 'react-bootstrap';
import { useAuth } from '../context/AuthContext.jsx';
import { getHotelById } from '../services/hotelService.js';
import { getRoomsByHotel } from '../services/roomService.js';
import { getFacilitiesByHotel } from '../services/facilityService.js';
import { getImagesByHotel } from '../services/imageService.js';
import { getReviewsByHotel, addReview } from '../services/reviewService.js';
import { createBooking } from '../services/bookingService.js';

const HotelDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [hotel, setHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [images, setImages] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [bookingRoomId, setBookingRoomId] = useState('');
  const [bookingCheckIn, setBookingCheckIn] = useState('');
  const [bookingCheckOut, setBookingCheckOut] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState('');

  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [hotelData, roomData, facilityData, imageData, reviewData] =
          await Promise.all([
            getHotelById(id),
            getRoomsByHotel(id),
            getFacilitiesByHotel(id),
            getImagesByHotel(id),
            getReviewsByHotel(id),
          ]);

        setHotel(hotelData);
        setRooms(roomData || []);
        setFacilities(facilityData || []);
        setImages(imageData || []);
        setReviews(reviewData || []);
      } catch (err) {
        console.error(err);
        setError('Failed to load hotel details');
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, [id]);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setBookingError('');
    setBookingSuccess('');

    if (!user || user.role !== 'CUSTOMER') {
      setBookingError('Please login as a customer to book.');
      return;
    }

    if (!bookingRoomId || !bookingCheckIn || !bookingCheckOut) {
      setBookingError('Please select room and dates.');
      return;
    }

    try {
      await createBooking({
        customerId: user.id,
        hotelId: Number(id),
        roomId: Number(bookingRoomId),
        checkInDate: bookingCheckIn,
        checkOutDate: bookingCheckOut,
      });
      setBookingSuccess('Booking created successfully.');
      setTimeout(() => navigate('/customer/bookings'), 1000);
    } catch (err) {
      console.error(err);
      setBookingError(
        err.response?.data?.message || 'Failed to create booking. Please try again.'
      );
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewMessage('');

    if (!user || user.role !== 'CUSTOMER') {
      setReviewMessage('You must be logged in as a customer to review.');
      return;
    }

    try {
      await addReview({
        hotelId: Number(id),
        customerId: user.id,
        rating: reviewRating,
        comment: reviewComment,
      });
      setReviewMessage('Review added successfully.');

      const updatedReviews = await getReviewsByHotel(id);
      setReviews(updatedReviews || []);
      setReviewComment('');
      setReviewRating(5);
    } catch (err) {
      console.error(err);
      setReviewMessage('Failed to add review.');
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!hotel) return <Alert variant="warning">Hotel not found.</Alert>;

  const primaryImage =
    images.find((img) => img.primary || img.isPrimary) || images[0];

  return (
    <>
      <Row className="mb-4">
        <Col md={8}>
          <h2 className="mb-1">{hotel.name}</h2>
          <p className="text-muted mb-1">{hotel.location}</p>
          <p className="text-muted">{hotel.address}</p>
          <Badge bg="success" className="mb-2">
            {hotel.rating ? hotel.rating.toFixed(1) : 'No rating'}
          </Badge>
          <p>{hotel.description}</p>

          {primaryImage && (
            <Card className="mb-3">
              <Card.Img src={primaryImage.imageUrl} alt={hotel.name} />
            </Card>
          )}

          {facilities.length > 0 && (
            <>
              <h5 className="mt-3">Facilities</h5>
              <div className="d-flex flex-wrap gap-2">
                {facilities.map((f) => (
                  <Badge bg="light" text="dark" key={f.id}>
                    {f.name || f.facilityName}
                  </Badge>
                ))}
              </div>
            </>
          )}
        </Col>

        <Col md={4}>
          <Card className="shadow-sm mb-3">
            <Card.Body>
              <h5 className="mb-3">Book your stay</h5>

              {rooms.length === 0 ? (
                <p className="text-muted">No rooms available for booking.</p>
              ) : (
                <Form onSubmit={handleBookingSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Room</Form.Label>
                    <Form.Select
                      value={bookingRoomId}
                      onChange={(e) => setBookingRoomId(e.target.value)}
                      required
                    >
                      <option value="">Select a room</option>
                      {rooms.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.roomType} — {room.price} / night
                          {room.available === false ? ' (Not available)' : ''}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Check-in</Form.Label>
                    <Form.Control
                      type="date"
                      value={bookingCheckIn}
                      onChange={(e) => setBookingCheckIn(e.target.value)}
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Check-out</Form.Label>
                    <Form.Control
                      type="date"
                      value={bookingCheckOut}
                      onChange={(e) => setBookingCheckOut(e.target.value)}
                      required
                    />
                  </Form.Group>

                  {bookingError && (
                    <Alert variant="danger" className="py-1">
                      {bookingError}
                    </Alert>
                  )}
                  {bookingSuccess && (
                    <Alert variant="success" className="py-1">
                      {bookingSuccess}
                    </Alert>
                  )}

                  <Button type="submit" variant="primary" className="w-100">
                    Book Now
                  </Button>
                </Form>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={8}>
          <h5 className="mb-3">Guest reviews</h5>
          {reviews.length === 0 ? (
            <p className="text-muted">No reviews yet.</p>
          ) : (
            <ListGroup className="mb-3">
              {reviews.map((rev) => (
                <ListGroup.Item key={rev.id}>
                  <div className="d-flex justify-content-between">
                    <strong>{rev.customerName || 'Guest'}</strong>
                    <Badge bg="secondary">{rev.rating}/5</Badge>
                  </div>
                  <small className="text-muted d-block mb-1">
                    {rev.createdAt?.slice(0, 10)}
                  </small>
                  <div>{rev.comment}</div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}

          <Card className="shadow-sm">
            <Card.Body>
              <h6 className="mb-3">Write a review</h6>
              {reviewMessage && (
                <Alert variant="info" className="py-1">
                  {reviewMessage}
                </Alert>
              )}
              <Form onSubmit={handleReviewSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Rating</Form.Label>
                  <Form.Select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Comment</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                  />
                </Form.Group>
                <Button type="submit" variant="outline-primary">
                  Submit Review
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default HotelDetails;