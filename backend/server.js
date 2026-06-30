const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const uploadRoutes = require("./routes/uploadRoutes");

const app = express();

// =====================
// MIDDLEWARE (IMPORTANT ORDER)
// =====================
app.use(cors({
  origin: "http://localhost:5173",
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// =====================
// DATABASE
// =====================
connectDB();

// =====================
// ROUTES
// =====================
app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);

// =====================
// TEST ROUTE
// =====================
app.get("/", (req, res) => {
  res.send("Resume Analyzer API Running");
});

// =====================
// START SERVER
// =====================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});