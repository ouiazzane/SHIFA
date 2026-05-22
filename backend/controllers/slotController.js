const Disponibilite = require("../models/Disponibilite");

// ================================
// GET SLOTS
// ================================
exports.getSlots = async (req, res) => {
  try {
    const { practitionerId, date } = req.query;

    console.log("📥 GET SLOTS:", req.query);

    if (!practitionerId) {
      return res.status(400).json({
        error: "practitionerId requis",
      });
    }

    const filter = {
      praticien: practitionerId,
    };

    if (date) {
      const d = new Date(date);

      if (isNaN(d.getTime())) {
        return res.status(400).json({ error: "Date invalide" });
      }

      const start = new Date(d);
      start.setHours(0, 0, 0, 0);

      const end = new Date(d);
      end.setHours(23, 59, 59, 999);

      filter.date = { $gte: start, $lte: end };
    }
console.log("FILTER:", filter);
    const slots = await Disponibilite.find(filter).sort({
      date: 1,
      heureDebut: 1,
    });

    console.log("📦 SLOTS:", slots);

    res.json(slots);
  } catch (err) {
    console.error("❌ getSlots:", err);
    res.status(500).json({ error: err.message });
  }
};

// ================================
// CREATE SLOT
// ================================
exports.createSlot = async (req, res) => {
  try {
    console.log("📥 BODY:", req.body);
    console.log("👤 USER:", req.user);

    const { date, heureDebut, heureFin } = req.body;

    if (!date || !heureDebut || !heureFin) {
      return res.status(400).json({
        error: "date, heureDebut, heureFin requis",
      });
    }

    const praticienId = req.user?.id;

    if (!praticienId) {
      return res.status(401).json({
        error: "Token invalide",
      });
    }

    const startDate = new Date(date);

    // check overlap
    const conflict = await Disponibilite.findOne({
      praticien: praticienId,
      date: startDate,
      $or: [
        {
          heureDebut: { $lt: heureFin },
          heureFin: { $gt: heureDebut },
        },
      ],
    });

    console.log("⚠️ CONFLICT:", conflict);

    if (conflict) {
      return res.status(409).json({
        error: "Créneau déjà existant",
      });
    }

    const slot = await Disponibilite.create({
      praticien: praticienId,
      date: startDate,
      heureDebut,
      heureFin,
      statut: "libre",
    });

    console.log("✅ CREATED:", slot);

    res.status(201).json(slot);
  } catch (err) {
    console.error("❌ createSlot:", err);
    res.status(500).json({ error: err.message });
  }
};

// ================================
// UPDATE SLOT
// ================================
exports.updateSlotStatus = async (req, res) => {
  try {
    const { statut } = req.body;

    const praticienId = req.user?.id;

    const slot = await Disponibilite.findOneAndUpdate(
      { _id: req.params.id, praticien: praticienId },
      { statut },
      { new: true }
    );

    if (!slot) {
      return res.status(404).json({ error: "Slot introuvable" });
    }

    res.json(slot);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
// ================================
// UPDATE SLOT (DATE + HEURES)
// ================================
exports.updateSlot = async (req, res) => {
  try {
    const { date, heureDebut, heureFin } = req.body;

    const praticienId = req.user?.id;

    // 1. check slot exists + belongs to practitioner
    const slot = await Disponibilite.findOne({
      _id: req.params.id,
      praticien: praticienId,
    });

    if (!slot) {
      return res.status(404).json({
        error: "Slot introuvable",
      });
    }

    // ❌ منع تعديل slot إذا راه محجوز
    if (slot.statut === "réservé") {
      return res.status(400).json({
        error: "Impossible de modifier un créneau réservé",
      });
    }

    // 2. build new values (fallback old ones)
    const newDate = date ? new Date(date) : slot.date;
    const newHeureDebut = heureDebut || slot.heureDebut;
    const newHeureFin = heureFin || slot.heureFin;

    // 3. check overlap (important ⚠️)
    const conflict = await Disponibilite.findOne({
      praticien: praticienId,
      _id: { $ne: slot._id }, // ignore current slot
      date: newDate,
      $or: [
        {
          heureDebut: { $lt: newHeureFin },
          heureFin: { $gt: newHeureDebut },
        },
      ],
    });

    if (conflict) {
      return res.status(409).json({
        error: "Conflit avec un autre créneau",
      });
    }

    // 4. update
    slot.date = newDate;
    slot.heureDebut = newHeureDebut;
    slot.heureFin = newHeureFin;

    const updated = await slot.save();

    res.json(updated);

  } catch (err) {
    console.error("❌ updateSlot:", err);
    res.status(500).json({ error: err.message });
  }
};

// ================================
// DELETE SLOT
// ================================
exports.deleteSlot = async (req, res) => {
  try {
    const praticienId = req.user?.id;

    const slot = await Disponibilite.findOneAndDelete({
      _id: req.params.id,
      praticien: praticienId,
    });

    if (!slot) {
      return res.status(404).json({ error: "Slot introuvable" });
    }

    res.json({ message: "Supprimé", slot });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};