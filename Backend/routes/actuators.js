const express = require("express");
const router = express.Router();

const {
  getActuatorsState,
  toggleActuator,
} = require("../models/actuators");

// Dashboard cambia un actuador ON/OFF
router.post("/toggle", (req, res) => {
  const { device } = req.body;

  if (!device) {
    return res.status(400).json({ error: "Debes enviar 'device'" });
  }

  try {
    const newState = toggleActuator(device);
    console.log("Estado actuadores actualizado:", getActuatorsState());

    res.json({
      device,
      state: newState,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ESP32 obtiene el estado que debe aplicar
router.get("/", (req, res) => {
  res.json(getActuatorsState());
});

module.exports = router;