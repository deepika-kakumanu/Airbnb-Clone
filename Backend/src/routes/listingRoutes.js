
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
    createListing,
    getAllListings,
    getListingById,
    getMyListings,
    updateListing,
    deleteListing
} = require("../controllers/listingController");

// ========================================
// 1. PUBLIC ROUTES
// ========================================

// Get all listings
router.get("/", getAllListings);

// Get listings belonging to logged-in host
router.get(
    "/my-listings",
    authMiddleware,
    roleMiddleware("host"),
    getMyListings
);

// Get single listing by ID
router.get("/:id", getListingById);


// ========================================
// 2. HOST ONLY ROUTES
// ========================================

// Create listing
router.post(
    "/",
    authMiddleware,
    roleMiddleware("host"),
    createListing
);

// Update listing
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("host"),
    updateListing
);

// Delete listing
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("host"),
    deleteListing
);

module.exports = router;
