
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Database connection
const connectDB = require("./models/db");

// Routes
const listingRoutes = require("./routes/listingRoutes");
const userRoutes = require("./routes/userRoutes");

// Express app
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Airbnb Backend Running!"
    });
});

// API Routes
app.use("/api/listings", listingRoutes);
app.use("/api/users", userRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// Start server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
