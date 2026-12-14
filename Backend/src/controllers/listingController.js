
const Listing = require("../models/Listing");

// CREATE LISTING
const createListing = async (req, res) => {
    try {
        const listing = await Listing.create({
            ...req.body,
            host: req.user._id
        });

        res.status(201).json({
            success: true,
            message: "Listing created successfully",
            data: listing
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET ALL LISTINGS
const getAllListings = async (req, res) => {
    try {
        const listings = await Listing.find()
            .populate("host", "name email");

        res.status(200).json({
            success: true,
            count: listings.length,
            data: listings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET SINGLE LISTING
const getListingById = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id)
            .populate("host", "name email");

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Listing not found"
            });
        }

        res.status(200).json({
            success: true,
            data: listing
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get listings created by the logged-in host
async function getMyListings(req, res) {
    try {
        const listings = await Listing.find({
            host: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: listings.length,
            data: listings
        });

    } catch (error) {
        console.log("Get My Listings Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch your listings"
        });
    }
}

// UPDATE LISTING
const updateListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Listing not found"
            });
        }

        if (listing.host.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You cannot update another host's listing"
            });
        }

        const allowedUpdates = [
            "title",
            "description",
            "location",
            "latitude",
            "longitude",
            "price",
            "images",
            "category"
        ];

        allowedUpdates.forEach((field) => {
            if (req.body[field] !== undefined) {
                listing[field] = req.body[field];
            }
        });

        await listing.save();

        res.status(200).json({
            success: true,
            message: "Listing updated successfully",
            data: listing
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE LISTING
const deleteListing = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id);

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Listing not found"
            });
        }

        if (listing.host.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You cannot delete another host's listing"
            });
        }

        await listing.deleteOne();

        res.status(200).json({
            success: true,
            message: "Listing deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createListing,
    getAllListings,
    getListingById,
    getMyListings,
    updateListing,
    deleteListing
};