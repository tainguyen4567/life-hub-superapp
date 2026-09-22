const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const plannerRoutes = require("./routes/planner.routes");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB Atlas
connectDB();

app.use(cors());
app.use(express.json());

// Register API routes
app.use("/api/planner", plannerRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "planner-service" });
});

app.listen(PORT, () => {
  console.log(`Planner Service running on port ${PORT}`);
});
