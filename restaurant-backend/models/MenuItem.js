const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  img: String,
  price: { type: Number, required: true }
});

// Force Mongoose to use exact collection name
module.exports = mongoose.model("MenuItem", menuItemSchema, "menuitems");
