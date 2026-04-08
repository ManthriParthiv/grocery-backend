require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// ⚠️ IMPORTANT: Ensure your actual files are named exactly "items.js" and "shop.js"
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

// Serverless Configuration
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Local server running on port ${PORT}`));
}

module.exports = app;