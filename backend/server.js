const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Routes praticiens
app.use('/api/practitioners', require('./routes/practitionerRoutes'));
// Route créneaux/disponibilités
app.use('/api/slots', require('./routes/slotRoutes'));

app.listen(process.env.PORT, () => {
  console.log("Serveur lancé");
});
