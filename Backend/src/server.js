const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./models/db");
const listingRoutes = require("./routes/listingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Airbnb Backend Running!");
});

app.use("/api/listings", listingRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();