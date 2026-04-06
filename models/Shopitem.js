const mongoose = require("mongoose");

const shopItemSchema = new mongoose.Schema({
  name_en: { type: String, required: true },
  name_te: { type: String },
  quantity: { type: Number, required: true, default: 0 },
  unit: { type: String, required: true }
});

// We name it "ShopItem" so MongoDB creates a separate collection 
// (likely called "shopitems") from your regular grocery list.
module.exports = mongoose.model("ShopItem", shopItemSchema);