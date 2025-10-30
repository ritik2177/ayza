//server.js file

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(cors({
    origin: 'http://127.0.0.1:5501', // Allow requests from your frontend
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allowed HTTP methods
    allowedHeaders: ['Content-Type'], // Allowed headers
}));
app.use(express.json());        //to read JSON from frontend

// Connect MongoDB
if (process.env.MONGODB_URI) {
    mongoose.connect(process.env.MONGODB_URI)
        .then(() => console.log("MongoDB connected"))
        .catch((err) => console.log("MongoDB error:", err));
} else {
    console.log("MONGODB_URL not set — skipping DB connection (server will still run). To enable DB, set MONGODB_URL in .env");
}

// Routes (API)
app.get("/", (req, res) => {
    res.send("API is working");
});

// Use User Routes
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
