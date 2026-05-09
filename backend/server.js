const express = require("express");
const cors = require("cors");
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

