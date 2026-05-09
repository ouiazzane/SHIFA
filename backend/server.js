const express = require("express");
const cors = require("cors");
<<<<<<< HEAD
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const connectDB = require("./config/db");

// Configuration
dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes de base
app.get("/", (req, res) => {
  res.send("Backend SHIFA fonctionne 🚀");
});

// --- Routes de Test pour Postman ---

// Token Praticien
app.get("/api/test-token", (req, res) => {
  const token = jwt.sign(
    { id: "65b2a1c9e4b01234567890ab", role: "praticien" },
    process.env.JWT_SECRET || "fallback_secret",
    { expiresIn: "1h" }
  );
  res.json({ token, role: "praticien", message: "Copie ce token dans Postman > Headers > Authorization > Bearer <token>" });
});

// Token Patient
app.get('/api/test-patient-token', (req, res) => {
  const token = jwt.sign(
    { id: "65b2a1c9e4b01234567890cc", role: "patient" },
    process.env.JWT_SECRET || "fallback_secret",
    { expiresIn: "1h" }
  );
  res.json({ token, role: "patient", message: "Copiez ce token dans Postman > Headers > Authorization : Bearer <token>" });
});

// --- Montage des API ---
app.use('/api/practitioners', require('./routes/practitionerRoutes'));
app.use('/api/slots', require('./routes/slotRoutes'));
app.use('/api/rendezvous', require('./routes/rendezVousRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Serveur lancé sur http://localhost:${PORT}`);
});

=======
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const slotRoutes = require("./routes/slotRoutes");
const practitionerRoutes = require("./routes/practitionerRoutes");
const rendezVousRoutes = require("./routes/rendezVousRoutes");

const app = express();

// Middleware globaux
app.use(cors());
app.use(express.json());

// 🔗 Connexion MongoDB
const mongoURI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/shifa_local";

mongoose
  .connect(mongoURI)
  .then(() => console.log("✅ Connecté à MongoDB"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// 🧪 Route test
app.get("/", (req, res) => {
  res.send("Backend SHIFA fonctionne 🚀");
});

// 🔐 Token test (pour dev فقط)
app.get("/api/test-token", (req, res) => {
  const token = jwt.sign(
    { id: "65b2a1c9e4b01234567890ab", role: "praticien" },
    process.env.JWT_SECRET || "secret",
    { expiresIn: "1h" }
  );

  res.json({
    token,
    message: "Copie ce token dans Authorization: Bearer <token>",
  });
});

// 📦 Routes API
app.use("/api/practitioners", practitionerRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/rendezvous", rendezVousRoutes);

// 🚀 Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
>>>>>>> 5ce0ff3 (des modifications)
