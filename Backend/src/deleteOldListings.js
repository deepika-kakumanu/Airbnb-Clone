
require("dotenv").config();

const connectDB = require("./models/db");
const mongoose = require("mongoose");
const Listing = require("./models/Listing");

async function deleteOldListings() {
  try {
    await connectDB();

    // Exact old listing titles only
    const oldTitles = [
      "Luxury Apartment",
      "Beach House",
      "Premium Hill View Luxury Villa",
      "luxary hill"
    ];

    console.log("MongoDB Connected Successfully");

    // Preview before deletion
    const oldListings = await Listing.find({
      title: { $in: oldTitles }
    }).select("_id title location host");

    console.log("\nOld listings to delete:");
    console.table(oldListings.map(item => ({
      id: item._id.toString(),
      title: item.title,
      location: item.location
    })));

    // Delete only these old records
    const result = await Listing.deleteMany({
      title: { $in: oldTitles }
    });

    console.log("\nDeleted listings:", result.deletedCount);

    // Verify remaining listings
    const remaining = await Listing.find({})
      .select("title location price");

    console.log("\nRemaining properties:");
    console.table(remaining.map(item => ({
      title: item.title,
      location: item.location,
      price: item.price
    })));

    console.log("\nTotal remaining:", remaining.length);

  } catch (error) {
    console.error("Deletion Error:", error);
  } finally {
    await mongoose.disconnect();
  }
}

deleteOldListings();
