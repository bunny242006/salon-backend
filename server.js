console.log("🔥 NEW CODE RUNNING");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: '*' }));

// Enhanced logging for debugging
app.use((req, res, next) => {
  console.log(`📡 [${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Import model
const Booking = require("./models/Booking");

// Debug log
console.log("Server file is running...");

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Error:", err));

// Test route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});
app.use((req, res, next) => {
  console.log("👉 Request hit:", req.method, req.url);
  next();
});


// ✅ CREATE booking
app.post("/api/bookings", async (req, res) => {
  try {
    console.log("📦 BODY:", req.body);

    if (!req.body.name) {
      return res.status(400).json({ error: "No data received" });
    }

    const booking = new Booking(req.body);
    await booking.save();

    res.json({ message: "Booking saved successfully" });

  } catch (error) {
    console.log("❌ ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});
// ✅ GET all bookings
app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: "Error fetching bookings" });
  }
});


// Start server
app.listen(3000, () => {
  console.log("🔥 Server running on port 3000");
});