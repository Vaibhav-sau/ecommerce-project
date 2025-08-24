import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js"; // import your routes
import cors from "cors";



dotenv.config();

const app = express();

// ✅ Middleware to parse JSON body
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "ecommerce", // optional, can remove if included in URI
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ DB connection error:", err.message));

// Routes
app.use("/api/products", productRoutes);
app.use(cors());
// Default route
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
