import React from "react";
import { Routes, Route } from "react-router-dom";
import Container from "react-bootstrap/Container";
import AppNavbar from "./components/AppNavbar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// Public pages
import Home from "./pages/Home.jsx";
import HotelList from "./pages/HotelList.jsx";
import HotelDetails from "./pages/HotelDetails.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

// Customer
import CustomerBookings from "./pages/CustomerBookings.jsx";
import Profile from "./pages/Profile.jsx";
import ChangePassword from "./pages/ChangePassword.jsx";

// Manager
import ManagerDashboard from "./pages/ManagerDashboard.jsx";
import ManagerHotelsPage from "./pages/manager/ManagerHotelsPage.jsx";
import AddHotelPage from "./pages/manager/AddHotelPage.jsx";
import ManagerHotelBookings from "./pages/manager/ManagerHotelBookings.jsx";

// Admin
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AdminHotelsPage from "./pages/admin/AdminHotelsPage.jsx";

const App = () => {
  return (
    <>
      <AppNavbar />
      <main
        className="py-4"
        style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}
      >
        <Container>
          <Routes>
            {/* Public */}
            <Route path="/" element={<Home />} />
            <Route path="/hotels" element={<HotelList />} />
            <Route path="/hotels/:id" element={<HotelDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Customer */}
            <Route
              path="/customer/bookings"
              element={
                <ProtectedRoute allowedRoles={["CUSTOMER"]}>
                  <CustomerBookings />
                </ProtectedRoute>
              }
            />

            {/* Shared */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute allowedRoles={["CUSTOMER", "MANAGER", "ADMIN"]}>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/change-password"
              element={
                <ProtectedRoute allowedRoles={["CUSTOMER", "MANAGER", "ADMIN"]}>
                  <ChangePassword />
                </ProtectedRoute>
              }
            />

            {/* Manager */}
            <Route
              path="/manager/dashboard"
              element={
                <ProtectedRoute allowedRoles={["MANAGER"]}>
                  <ManagerDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/manager/hotels"
              element={
                <ProtectedRoute allowedRoles={["MANAGER"]}>
                  <ManagerHotelsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/manager/hotels/new"
              element={
                <ProtectedRoute allowedRoles={["MANAGER"]}>
                  <AddHotelPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/manager/bookings"
              element={
                <ProtectedRoute allowedRoles={["MANAGER"]}>
                  <ManagerHotelBookings />
                </ProtectedRoute>
              }
            />

            {/* Admin */}
            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute allowedRoles={["ADMIN"]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/hotels"
              element={
                <ProtectedRoute allowedRoles={["ADMIN"]}>
                  <AdminHotelsPage />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Container>
      </main>
    </>
  );
};

export default App;
