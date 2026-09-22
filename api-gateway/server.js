const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// Health check Gateway
app.get("/health", (req, res) => {
  res.json({ status: "UP", service: "api-gateway" });
});

// Proxy Planner API (Node.js - Port 5000)
app.use(
  createProxyMiddleware({
    target: process.env.NODE_SERVICE_URL || "http://localhost:5000",
    changeOrigin: true,
    pathFilter: "/api/planner",
  })
);

// Proxy Financial & Users API (Spring Boot - Port 8081)
app.use(
  createProxyMiddleware({
    target: process.env.SPRING_SERVICE_URL || "http://localhost:8081",
    changeOrigin: true,
    pathFilter: ["/api/users", "/api/financial"],
  })
);


app.listen(PORT, () => {
  console.log(`API Gateway running on http://localhost:${PORT}`);
});