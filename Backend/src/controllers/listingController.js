
const mongoose = require("mongoose");
const Listing = require("../models/Listing");

const createListing = async (req, res) => {
    try {
        // Only hosts can create listings
        if (req.user.role !== "host") {
            return res.status(403).json({
                success: false,
                message: "Only hosts can create listings"
            });
        }

        const listing = await Listing.create({
            ...req.body,
            host: req.user.id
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
        const listings = await Listing.find();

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
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid listing ID"
            });
        }

        const listing = await Listing.findById(id);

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


// UPDATE LISTING
const updateListing = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid listing ID"
            });
        }

        const listing = await Listing.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Listing not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Listing updated successfully",
            data: listing
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};


// DELETE LISTING
const deleteListing = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid listing ID"
            });
        }

        const listing = await Listing.findByIdAndDelete(id);

        if (!listing) {
            return res.status(404).json({
                success: false,
                message: "Listing not found"
            });
        }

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
    updateListing,
    deleteListing
};
