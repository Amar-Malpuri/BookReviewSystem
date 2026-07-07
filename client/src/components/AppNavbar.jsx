import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import {
  BsBuilding,
  BsHouseDoorFill,
  BsPersonCircle,
  BsBoxArrowRight,
  BsBoxArrowInRight,
  BsPersonPlus,
} from "react-icons/bs";

const AppNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <Navbar
      bg="white"
      expand="lg"
      className="shadow-sm"
      style={{ borderBottom: "3px solid #0d6efd" }}
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold d-flex align-items-center gap-2"
        >
          <BsBuilding size={22} />
          <span>BookMyStay</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/hotels">
              <BsHouseDoorFill className="me-1" />
              Hotels
            </Nav.Link>

            {user?.role === "CUSTOMER" && (
              <Nav.Link as={NavLink} to="/customer/bookings">
                My Bookings
              </Nav.Link>
            )}

            {user?.role === "MANAGER" && (
              <>
                <Nav.Link as={NavLink} to="/manager/dashboard">
                  Manager Dashboard
                </Nav.Link>
                <Nav.Link as={NavLink} to="/manager/hotels">
                  My Hotels
                </Nav.Link>
              </>
            )}

            {user?.role === "ADMIN" && (
              <>
                <Nav.Link as={NavLink} to="/admin/dashboard">
                  Admin Dashboard
                </Nav.Link>
                <Nav.Link as={NavLink} to="/admin/hotels">
                  Manage Hotels
                </Nav.Link>
              </>
            )}
          </Nav>

          <Nav className="ms-auto align-items-center">
            {user ? (
              <>
                <span className="me-3 text-muted d-flex align-items-center gap-1">
                  <BsPersonCircle />
                  <span>
                    {user.name} ({user.role})
                  </span>
                </span>
                <Nav.Link as={NavLink} to="/profile">
                  Profile
                </Nav.Link>
                <Nav.Link as={NavLink} to="/change-password">
                  Change Password
                </Nav.Link>
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="ms-2 d-flex align-items-center gap-1"
                  onClick={handleLogout}
                >
                  <BsBoxArrowRight />
                  <span>Logout</span>
                </Button>
              </>
            ) : (
              <>
                <Nav.Link
                  as={NavLink}
                  to="/login"
                  className="d-flex align-items-center gap-1"
                >
                  <BsBoxArrowInRight />
                  <span>Login</span>
                </Nav.Link>
                <Button
                  as={Link}
                  to="/register"
                  variant="primary"
                  size="sm"
                  className="ms-2 d-flex align-items-center gap-1"
                >
                  <BsPersonPlus />
                  <span>Sign Up</span>
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
