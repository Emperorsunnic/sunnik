const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const userRoute = require("./routes/user.Route.js");
const productRoute = require("./routes/product.js");

const app = express();
const PORT = process.env.PORT || 5000;

// Parse incoming JSON requests
app.use(express.json());

// Optional: Log parsed request body
app.use((req, res, next) => {
    console.log("Parsed Body:", req.body);
    next();
});

// Root route
app.get("/", (req, res) => {
    res.send("Hello progress! Your root route is working.");
});

// Routes
app.use("/api/auth", userRoute);
app.use("/api/products", productRoute);

// Connect to MongoDB
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Successfully connected to MongoDB!");
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
    });

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});