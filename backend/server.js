const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const connectDB = require("./config/db");

// config
dotenv.config();
connectDB();

const app = express();

const path = require("path");

// middleware
app.use(cors());
app.use(express.json());

// Servir les fichiers statiques (photos uploadées)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 📦 Routes

const slotRoutes = require("./routes/slotRoutes");
const practitionerRoutes = require("./routes/practitionerRoutes");
const rendezVousRoutes = require("./routes/rendezVousRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const praticienRoutes = require("./routes/praticienRoutes");
const patientRoutes = require("./routes/patientRoutes");

app.use("/api/practitioners", practitionerRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/rendezvous", rendezVousRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/praticien", praticienRoutes);
app.use("/api/patients", patientRoutes);

// 🧪 Home
app.get("/", (req, res) => {
  res.send("Backend SHIFA fonctionne 🚀");
});

// 🔐 Token praticien
app.get("/api/test-token", (req, res) => {
  const token = jwt.sign(
    { id: "65b2a1c9e4b01234567890ab", role: "praticien" },
    process.env.JWT_SECRET || "fallback_secret",
    { expiresIn: "1h" }
  );

  res.json({ token, role: "praticien" });
});

// 🔐 Token patient
app.get("/api/test-patient-token", (req, res) => {
  const token = jwt.sign(
    { id: "65b2a1c9e4b01234567890cc", role: "patient" },
    process.env.JWT_SECRET || "fallback_secret",
    { expiresIn: "1h" }
  );

  res.json({ token, role: "patient" });
});

// 🚀 Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});