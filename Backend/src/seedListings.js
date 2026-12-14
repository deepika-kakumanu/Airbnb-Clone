
require("dotenv").config();

const connectDB = require("./models/db");
const mongoose = require("mongoose");

const Listing = require("./models/Listing");
const User = require("./models/User");

// Six sample properties
const sampleListings = [

    {
        title: "Luxury Pool Villa – Bali",
        description:
            "Private luxury villa with a swimming pool, spacious bedrooms, tropical garden and modern interiors.",
        location: "Seminyak, Bali, Indonesia",
        latitude: -8.6917,
        longitude: 115.1685,
        price: 8500,
        category: "Villa",
        images: [
            "https://images.unsplash.com/photo-1613490493576-7fde63acd811"
        ]
    },

    {
        title: "Parisian Eiffel View Apartment",
        description:
            "Elegant apartment with Eiffel Tower views, comfortable interiors and a private balcony.",
        location: "Paris, France",
        latitude: 48.8584,
        longitude: 2.2945,
        price: 12000,
        category: "Apartment",
        images: [
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"
        ]
    },

    {
        title: "Agonda Beach Cottage",
        description:
            "Peaceful beachfront cottage surrounded by palm trees, with a relaxing beachside atmosphere.",
        location: "Agonda, Goa, India",
        latitude: 15.0460,
        longitude: 73.9870,
        price: 3500,
        category: "Cottage",
        images: [
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        ]
    },

    {
        title: "Mountain Meadow Cabin",
        description:
            "Wooden mountain cabin surrounded by pine forests and beautiful green landscapes.",
        location: "Manali, Himachal Pradesh, India",
        latitude: 32.2396,
        longitude: 77.1887,
        price: 4000,
        category: "Cottage",
        images: [
            "https://images.unsplash.com/photo-1510798831971-661eb04b3739"
        ]
    },

    {
        title: "Modern City View Apartment",
        description:
            "Modern apartment with spacious living areas, large windows and a beautiful city view.",
        location: "Uppal, Hyderabad, Telangana, India",
        latitude: 17.4050,
        longitude: 78.5590,
        price: 5000,
        category: "Apartment",
        images: [
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72"
        ]
    },

    {
        title: "Lakeside Private Pool Villa",
        description:
            "Beautiful lakeside property with private pool villas, green surroundings and scenic views.",
        location: "Udaipur, Rajasthan, India",
        latitude: 24.5854,
        longitude: 73.7125,
        price: 7000,
        category: "Resort",
        images: [
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d"
        ]
    }

];


async function seedListings() {

    try {

        await connectDB();

        // Find existing host account
        const host = await User.findOne({
            email: "host123@gmail.com"
        });

        if (!host) {
            throw new Error(
                "Host account not found. Please check host email."
            );
        }

        console.log("Host found:", host.email);

        let createdCount = 0;
        let updatedCount = 0;

        for (const property of sampleListings) {

            // Prevent duplicate sample properties
            const existing = await Listing.findOne({
                title: property.title,
                host: host._id
            });

            await Listing.findOneAndUpdate(
                {
                    title: property.title,
                    host: host._id
                },
                {
                    $set: {
                        ...property,
                        host: host._id
                    },
                    $setOnInsert: {
                        bookingVersion: 0
                    }
                },
                {
                    upsert: true,
                    new: true,
                    runValidators: true,
                    setDefaultsOnInsert: true
                }
            );

            if (existing) {
                updatedCount++;
                console.log("Updated:", property.title);
            } else {
                createdCount++;
                console.log("Created:", property.title);
            }
        }

        console.log("--------------------------------");
        console.log("Sample properties processing completed!");
        console.log("Created:", createdCount);
        console.log("Updated:", updatedCount);
        console.log("Total sample properties:", sampleListings.length);
        console.log("--------------------------------");

    } catch (error) {

        console.error("Seeding Error:", error);

    } finally {

        await mongoose.disconnect();
        process.exit();

    }

}

seedListings();
