// config.js

function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "login.html";
}
window.logout = logout;

function getSavedEmail() {
  return localStorage.getItem("userEmail") || "user@test.cl";
}

function saveLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadLocal(key, defaultValue) {
  const raw = localStorage.getItem(key);
  if (!raw) return defaultValue;
  try {
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}

// ------- DISPOSITIVOS / CONEXIÓN ---------
async function checkDeviceStatus() {
  const statusEl = document.getElementById("device-status");
  const syncEl = document.getElementById("device-last-sync");

  if (!statusEl || !syncEl) return;

  try {
    // probamos llamar a sensores y actuadores para ver si el backend responde
    const [sensRes, actRes] = await Promise.all([
      fetch("http://localhost:3000/api/sensors"),
      fetch("http://localhost:3000/api/actuators"),
    ]);

    if (sensRes.ok && actRes.ok) {
      statusEl.textContent = "En línea";
      statusEl.className = "config-status-ok";
      const now = new Date();
      syncEl.textContent =
        "Última sincronización: " +
        now.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" });
    } else {
      statusEl.textContent = "Sin conexión con el backend.";
      statusEl.className = "config-status-bad";
    }
  } catch (error) {
    statusEl.textContent = "No se pudo contactar al invernadero.";
    statusEl.className = "config-status-bad";
  }
}

// ------- RIEGO AUTOMÁTICO ---------
function initRiegoAuto() {
  const activo = document.getElementById("riego-auto-activo");
  const hora = document.getElementById("riego-hora");
  const duracion = document.getElementById("riego-duracion");
  const status = document.getElementById("riego-status");
  const form = document.getElementById("form-riego-auto");

  if (!activo || !hora || !duracion || !form) return;

  // cargar valores guardados
  const saved = loadLocal("riegoAutomatico", {
    activo: false,
    hora: "",
    duracion: 5,
  });

  activo.checked = !!saved.activo;
  if (saved.hora) hora.value = saved.hora;
  duracion.value = saved.duracion;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      activo: activo.checked,
      hora: hora.value,
      duracion: parseInt(duracion.value || "0", 10),
    };

    if (!data.hora) {
      status.textContent = "Selecciona una hora de riego.";
      return;
    }
    if (!data.duracion || data.duracion <= 0) {
      status.textContent = "Indica una duración válida en minutos.";
      return;
    }

    // guardar localmente
    saveLocal("riegoAutomatico", data);

    // si quieres integrarlo con el backend:
    try {
      await fetch("http://localhost:3000/api/actuators/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      status.textContent =
        "Programación guardada: " +
        (data.activo ? "activo " : "inactivo ") +
        "a las " +
        data.hora +
        " por " +
        data.duracion +
        " min.";
    } catch (error) {
      // si /schedule no existe, al menos queda guardado local
      status.textContent =
        "Programación guardada localmente. (No se pudo contactar al servidor.)";
    }
  });
}

// ------- ALERTAS ---------
function initAlerts() {
  const cTemp = document.getElementById("alerts-temp");
  const cHum = document.getElementById("alerts-humidity");
  const cConn = document.getElementById("alerts-connection");
  const btn = document.getElementById("save-alerts-btn");
  const status = document.getElementById("alerts-status");

  if (!cTemp || !cHum || !cConn || !btn) return;

  const saved = loadLocal("alertasInvernadero", {
    temp: true,
    humidity: true,
    connection: false,
  });

  cTemp.checked = saved.temp;
  cHum.checked = saved.humidity;
  cConn.checked = saved.connection;

  btn.addEventListener("click", () => {
    const data = {
      temp: cTemp.checked,
      humidity: cHum.checked,
      connection: cConn.checked,
    };
    saveLocal("alertasInvernadero", data);
    status.textContent = "Preferencias de alertas guardadas.";
  });
}

// ------- SOPORTE ---------
function initSupportForm() {
  const form = document.getElementById("form-support");
  const msg = document.getElementById("support-message");
  const contact = document.getElementById("support-contact");
  const status = document.getElementById("support-status");

  if (!form || !msg || !status) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const texto = msg.value.trim();
    const correo = contact.value.trim();

    if (!texto) {
      status.textContent = "Escribe un comentario o problema antes de enviar.";
      return;
    }

    // Aquí podrías hacer un POST real a /api/support
    console.log("Soporte enviado:", { texto, correo });

    status.textContent = "Comentario enviado. ¡Gracias por tu feedback!";
    msg.value = "";
    contact.value = correo; // dejamos el correo escrito si lo puso
  });
}

// ------- INIT GENERAL ---------
document.addEventListener("DOMContentLoaded", () => {
  const navbarEmail = document.getElementById("navbar-email");
  if (navbarEmail) navbarEmail.textContent = getSavedEmail();

  checkDeviceStatus();
  initRiegoAuto();
  initAlerts();
  initSupportForm();
});