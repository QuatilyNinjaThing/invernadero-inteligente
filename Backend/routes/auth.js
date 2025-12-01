// routes/auth.js

const express = require("express");
const router = express.Router();

const {
  createUser,
  validateUser,
  findUserByEmail,
} = require("../models/users");

// POST /api/auth/register
// Crea un nuevo usuario
router.post("/register", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Correo y contraseña son obligatorios." });
  }

  try {
    const user = createUser(email, password);
    return res.status(201).json({
      message: "Usuario registrado correctamente.",
      user: { id: user.id, email: user.email },
    });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// POST /api/auth/login
// Valida credenciales y devuelve un "token" simple
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Correo y contraseña son obligatorios." });
  }

  const user = validateUser(email, password);
  if (!user) {
    return res.status(401).json({ error: "Credenciales inválidas." });
  }

  // Token de mentira solo para identificar la sesión en el frontend
  const fakeToken = "token-" + user.id + "-" + Date.now();

  return res.json({
    message: "Inicio de sesión correcto.",
    token: fakeToken,
    user: { id: user.id, email: user.email },
  });
});

// POST /api/auth/recover
// Simula recuperación de contraseña (no envía correo real, solo responde OK)
router.post("/recover", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Debes indicar un correo." });
  }

  const user = findUserByEmail(email);

  if (!user) {
    // Por seguridad, respondemos igual aunque el correo no exista
    return res.json({
      message:
        "Si el correo está registrado, se enviarán instrucciones de recuperación.",
    });
  }

  // Aquí en un sistema real enviarías un correo o token de recuperación
  return res.json({
    message:
      "Se ha registrado la solicitud de recuperación. (Simulado en esta versión).",
  });
});

module.exports = router;