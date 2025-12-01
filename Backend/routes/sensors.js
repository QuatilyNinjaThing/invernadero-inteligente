const express = require("express");
const router = express.Router();

const {
  getSensorData,
  updateSensorData,
} = require("../models/sensors");

// Dashboard → obtiene sensores
router.get("/", (req, res) => {
  res.json(getSensorData());
});

// ESP32 → envía sus mediciones
router.post("/update", (req, res) => {
  const { temperatura, humedadAmbiente, humedadSuelo } = req.body;

  if (
    typeof temperatura !== "number" ||
    typeof humedadAmbiente !== "number" ||
    typeof humedadSuelo !== "number"
  ) {
    return res.status(400).json({ error: "Datos inválidos" });
  }

  updateSensorData({ temperatura, humedadAmbiente, humedadSuelo });
  console.log("Sensores actualizados desde ESP32:", {
    temperatura,
    humedadAmbiente,
    humedadSuelo,
  });

  res.json({ ok: true });
});

module.exports = router;