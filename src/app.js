require('dotenv').config();
const express = require('express');
const personRoutes = require("./controllers/personRoutes")
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Verify MONGO_URI exists to prevent terminal crash
if (!process.env.MONGO_URI) {
  console.error("❌ Fatal Error: MONGO_URI is not defined in the .env file.");
  process.exit(1);
}

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Successfully connected to MongoDB Atlas"))
  .catch(err => console.error("❌ Connection error:", err));

app.use('/api/person', personRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});