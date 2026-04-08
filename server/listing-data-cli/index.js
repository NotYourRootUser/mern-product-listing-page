require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const Listing = require("../models/listingModel");
const connectDb = require("../config/db");
const listingsSeedData = require("./data/listingsSeedData");

mongoose.Promise = global.Promise;

const seedListings = async () => {
  try {
    await connectDb();
    await Listing.deleteMany();
    await Listing.insertMany(listingsSeedData);
    console.log("All listings seeded successfully to MongoDB");
  } catch (error) {
    console.error("Something went wrong. Couldn't seed listings!", error);
  } finally {
    mongoose.connection.close();
  }
};

const deleteAllListings = async () => {
  try {
    await connectDb();
    await Listing.deleteMany();
    console.log("All listings successfully removed from Mongo!");
  } catch (error) {
    console.error("Listings weren't removed, something went wrong", error);
  } finally {
    mongoose.connection.close();
  }
};

module.exports = {
  seedListings,
  deleteAllListings,
};
