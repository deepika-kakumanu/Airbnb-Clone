
const express = require("express");

const router = express.Router();

const {
    createListing,
    getAllListings,
    getListingById,
    updateListing,
    deleteListing
} = require("../controllers/listingController");

const { protect } = require("../middleware/authMiddleware");

// CREATE - Login required
router.post("/", protect, createListing);

// READ ALL - Public
router.get("/", getAllListings);

// READ ONE - Public
router.get("/:id", getListingById);

// UPDATE - Login required
router.put("/:id", protect, updateListing);

// DELETE - Login required
router.delete("/:id", protect, deleteListing);

module.exports = router;
