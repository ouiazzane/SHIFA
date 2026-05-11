const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const slotRoutes = require("./routes/slotRoutes");
const practitionerRoutes = require("./routes/practitionerRoutes");
const rendezVousRoutes = require("./routes/rendezVousRoutes");
require("dotenv").config(); // Pour lire le fichier .env

const app = express();

app.use(cors());
app.use(express.json());

// 1. Connexion à la base de données (utilise la variable d'environnement si elle existe, sinon utilise la base locale)
const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/shifa_local";
mongoose.connect(mongoURI)
  .then(() => console.log("✅ Connecté à MongoDB"))
  .catch((err) => console.error("❌ Erreur de connexion MongoDB:", err));

app.get("/", (req, res) => {
  res.send("Backend SHIFA fonctionne 🚀");
});

// 2. Route temporaire pour te générer un faux token de médecin pour Postman
app.get("/api/test-token", (req, res) => {
  const token = jwt.sign(
    { id: "65b2a1c9e4b01234567890ab", role: "praticien" },
    process.env.JWT_SECRET || "b59c67bf196a4758191e42f76670ceba65fa2afeb609e3e15f36e44f8087948a",
    { expiresIn: "1h" }
  );
  res.json({ token, message: "Copie ce token dans Postman > Headers > Authorization > Bearer <token>" });
});

// Montage des routes
app.use("/api/practitioners", practitionerRoutes);
app.use("/api/slots", slotRoutes);
app.use("/api/rendezvous", rendezVousRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
