
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ListingDetails from "./pages/ListingDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import HostDashboard from "./pages/HostDashboard";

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

