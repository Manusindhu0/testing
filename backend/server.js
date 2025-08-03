const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Load environment variables if .env file exists
try {
  require("dotenv").config();
} catch (error) {
  console.log("No .env file found, using default values");
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/stridex";

// Check if MongoDB is available
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, { 
      useNewUrlParser: true, 
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000 // 5 second timeout
    });
    console.log("MongoDB connected to:", MONGO_URI);
    return true;
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    console.log("Starting server without database - using in-memory storage");
    return false;
  }
};

// Initialize database connection
let dbConnected = false;
connectDB().then(connected => {
  dbConnected = connected;
});

// Example route
app.get("/", (req, res) => {
  res.send("API is running");
});

// Placeholder for auth/user routes
app.use("/api/auth", require("./routes/auth"));
// app.use("/api/users", require("./routes/users"));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});