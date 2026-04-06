require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const ShopItem = require("./models/Shopitem"); // Adjust the path if necessary
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const itemRoutes = require("./routes/items");
app.use("/api/items", itemRoutes);

const shopRoutes = require("./routes/Shop");
app.use("/api/shop", shopRoutes);

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch(err => {
    console.error("MongoDB Connection Error:");
    console.error(err.message);
  });

console.log("URI:", process.env.MONGO_URI);

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});