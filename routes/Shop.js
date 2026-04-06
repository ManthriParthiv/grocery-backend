const express = require("express");
const router = express.Router();
const ShopItem = require("../models/Shopitem"); // ⚠️ Pointing to your new model

// ➕ Add shop item
router.post("/", async (req, res) => {
  const item = new ShopItem(req.body);
  const saved = await item.save();
  res.json(saved);
});

// 📥 Get all shop items
router.get("/", async (req, res) => {
  const items = await ShopItem.find();
  res.json(items);
});

// ✏️ Update quantity
router.put("/:id", async (req, res) => {
  const updated = await ShopItem.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// 🗑 Delete shop item
router.delete("/:id", async (req, res) => {
  await ShopItem.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;