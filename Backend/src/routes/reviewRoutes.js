
const express = require("express");
const router = express.Router();

const {
    createReview,
    getListingReviews
} = require("../controllers/reviewController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Get reviews for a property
router.get("/listing/:listingId", getListingReviews);

// Create review - guests only
router.post(
    "/",
    authMiddleware,
    roleMiddleware("guest"),
    createReview
);

module.exports = router;
