import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import patientRoutes from "./routes/patientRoutes.js";

dotenv.config();

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* MongoDB Connection */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

/* Routes */
app.get("/", (req, res) => {
  res.send("Backend is working 🚀");
});

app.use("/api/patients", patientRoutes);

/* Server */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
