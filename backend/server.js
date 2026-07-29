require("dotenv").config();

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

// Create Express App FIRST
const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Routes
const progressRoutes = require("./routes/progress");
const authRoutes = require("./routes/auth");
const aiRoutes = require("./routes/ai");
const quizRoutes = require("./routes/quiz");
const problemRoutes = require("./routes/problems");
const adminRoutes = require("./routes/admin");
const extraRoutes = require("./routes/extra");
const copilotRoutes = require("./routes/copilot");
const jdRoutes = require("./routes/jd");
const mockRoutes = require("./routes/mockInterview");
const codeRoutes = require("./routes/code");
const resumeBuilderRoutes = require("./routes/resumebuilder");
const atsRoutes = require("./routes/ats");
const githubRoutes = require("./routes/github");
const linkedinRoutes = require("./routes/linkedinRoutes");
const vlmRoutes = require("./routes/vlmRoutes");

// MongoDB Connection
const MONGO =
  process.env.MONGO_URI ||
  "mongodb://localhost:27017/placement";

mongoose.set("bufferCommands", false);

mongoose
  .connect(MONGO, { serverSelectionTimeoutMS: 2000 })
  .then(() => {
    console.log("✅ MongoDB connected");
    if (mongoose.connection.db) {
      console.log("Database Name:", mongoose.connection.db.databaseName);
    }
  })
  .catch((err) => {
    console.warn("⚠️ MongoDB connection notice:", err.message || err);
    console.warn("Operating with safe mock/in-memory authentication fallback mode.");
  });

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", extraRoutes);
app.use("/api/copilot", copilotRoutes);
app.use("/api/jd", jdRoutes);
app.use("/api/mock", mockRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/resumebuilder", resumeBuilderRoutes);
app.use("/api/ats", atsRoutes);
app.use("/api/github", githubRoutes);
app.use("/api/linkedin", linkedinRoutes);
app.use("/api/vlm", vlmRoutes);

// Code Runner Route
app.use("/api/code", codeRoutes);

// Health Check
app.get("/", (req, res) => {
  res.send("🚀 Placement Prep Backend Running");
});

// Start Server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});