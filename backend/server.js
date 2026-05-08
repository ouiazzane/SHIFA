const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

const jwt = require('jsonwebtoken');

// Route temporaire pour générer un token de patient pour les tests Postman
app.get('/api/test-patient-token', (req, res) => {
  const token = jwt.sign(
    { id: "65b2a1c9e4b01234567890cc", role: "patient" },
    process.env.JWT_SECRET || "b59c67bf196a4758191e42f76670ceba65fa2afeb609e3e15f36e44f8087948a",
    { expiresIn: "1h" }
  );
  res.json({ token, message: "Copiez ce token dans Postman > Headers > Authorization : Bearer <token>" });
});

// Routes praticiens
app.use('/api/practitioners', require('./routes/practitionerRoutes'));
// Route créneaux/disponibilités
app.use('/api/slots', require('./routes/slotRoutes'));
// Route rendez-vous
app.use('/api/rendezvous', require('./routes/rendezVousRoutes'));

app.listen(process.env.PORT, () => {
  console.log("Serveur lancé");
});
