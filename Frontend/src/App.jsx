
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ListingDetails from "./pages/ListingDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import HostDashboard from "./pages/HostDashboard";
import MyBookings from "./pages/MyBookings";
import WriteReview from "./pages/WriteReview";
function App() {
    const [searchLocation, setSearchLocation] = useState("");

    return (
        <BrowserRouter>
            <Navbar onSearch={setSearchLocation} />

            <Routes>
                {/* Home Page */}
                <Route
                    path="/"
                    element={
                        <Home searchLocation={searchLocation} />
                    }
                />

                {/* Authentication Pages */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Listing Details */}
                <Route
                    path="/listing/:id"
                    element={<ListingDetails />}
                />
                <Route
                    path="/my-bookings"
                    element={
                    <ProtectedRoute allowedRole="guest">
                        <MyBookings />
                    </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/write-review/:bookingId"
                        element={
                            <ProtectedRoute allowedRole="guest">
                            <WriteReview />
                            </ProtectedRoute>
                        }
                        />

                {/* Protected Host Dashboard */}
                <Route
                    path="/host-dashboard"
                    element={
                        <ProtectedRoute allowedRole="host">
                            <HostDashboard />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

