
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ListingDetails from "./pages/ListingDetails";

function App() {
    const [searchLocation, setSearchLocation] = useState("");

    return (
        <BrowserRouter>
            <Navbar onSearch={setSearchLocation} />

            <Routes>
                <Route
                    path="/"
                    element={
                        <Home searchLocation={searchLocation} />
                    }
                />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/listing/:id" element={<ListingDetails />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
