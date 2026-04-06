const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  name_en: String,
  name_te: String,
  quantity: Number,
  unit: String,
});

module.exports = mongoose.model("Item", itemSchema);