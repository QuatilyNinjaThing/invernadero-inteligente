// dashboard.js

const API_BASE = "http://localhost:3000/api";
const SENSORS_URL = `${API_BASE}/sensors`;
const ACTUATORS_URL = `${API_BASE}/actuators`;
const ACTUATORS_TOGGLE_URL = `${API_BASE}/actuators/toggle`;

// --------- SESSION / NAVBAR ---------

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
window.logout = logout; // para que funcione el onclick del botón

function initNavbarUser() {
  const email = localStorage.getItem("userEmail") || "usuario@example.com";
  const name = localStorage.getItem("userName") || "Usuario";

  const emailEl = document.getElementById("navbar-email");
  const nameEl = document.getElementById("navbar-name");

  if (emailEl) emailEl.textContent = email;
  if (nameEl) nameEl.textContent = name;
}

// --------- SENSORES ---------

function renderSensores(data) {
  const cont = document.getElementById("sensores");
  if (!cont) return;

  cont.innerHTML = `
    <div class="sensor-row">
      <div class="sensor-icon">🌡️</div>
      <div>
        <div class="sensor-main">Temperatura: ${data.temperatura.toFixed(1)} °C</div>
        <div class="sensor-label">Rango ideal: 20 °C – 26 °C</div>
      </div>
    </div>

    <div class="sensor-row">
      <div class="sensor-icon">💧</div>
      <div>
        <div class="sensor-main">Humedad Ambiente: ${data.humedadAmbiente}%</div>
        <div class="sensor-label">Evita cambios bruscos de humedad.</div>
      </div>
    </div>

    <div class="sensor-row">
      <div class="sensor-icon">🌱</div>
      <div>
        <div class="sensor-main">Humedad Suelo: ${data.humedadSuelo}%</div>
        <div class="sensor-label">No encharques el sustrato.</div>
      </div>
    </div>
  `;
}

async function cargarSensores() {
  try {
    const res = await fetch(SENSORS_URL);
    if (!res.ok) throw new Error("Error HTTP sensores");
    const data = await res.json();
    renderSensores(data);
  } catch (err) {
    const cont = document.getElementById("sensores");
    if (cont) {
      cont.innerHTML = `<p class="sensor-label">No se pudieron cargar los datos de sensores.</p>`;
    }
    console.error("Error al cargar sensores:", err);
  }
}

// --------- ACTUADORES / SWITCHES ---------

function actualizarUIActuadores(estado) {
  // estado viene del backend, ej: { riego: true, ventilacion: false, luz: true }
  const mapping = [
    { device: "riego",        checkboxId: "toggle-riego",        labelId: "estado-riego" },
    { device: "ventilacion",  checkboxId: "toggle-ventilacion",  labelId: "estado-ventilacion" },
    { device: "luz",          checkboxId: "toggle-luz",          labelId: "estado-luz" },
  ];

  mapping.forEach((m) => {
    const checked = !!estado[m.device];
    const cb = document.getElementById(m.checkboxId);
    const label = document.getElementById(m.labelId);

    if (cb) cb.checked = checked;
    if (label) label.textContent = checked ? "ON" : "OFF";
  });
}

async function cargarEstadoActuadores() {
  try {
    const res = await fetch(ACTUATORS_URL);
    if (!res.ok) throw new Error("Error HTTP actuadores");
    const data = await res.json();
    actualizarUIActuadores(data);
  } catch (err) {
    console.error("Error al cargar actuadores:", err);
  }
}

async function manejarToggleActuador(event) {
  const cb = event.target;
  if (!(cb instanceof HTMLInputElement)) return;

  const device = cb.dataset.device;
  if (!device) return;

  // revertimos visualmente hasta saber la respuesta del servidor
  cb.disabled = true;

  try {
    const res = await fetch(ACTUATORS_TOGGLE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ device }),
    });

    if (!res.ok) {
      throw new Error("Error HTTP al cambiar actuador");
    }

    const data = await res.json();
    // data debería ser el estado completo, ej: { riego: true, ventilacion: false, luz: false }
    actualizarUIActuadores(data);
  } catch (err) {
    console.error("Error al cambiar actuador:", err);
    // si hubo error, revertimos el checkbox
    cb.checked = !cb.checked;
    alert("No se pudo cambiar el estado del actuador.");
  } finally {
    cb.disabled = false;
  }
}

function initActuadores() {
  // listeners para todos los switches
  const switches = document.querySelectorAll(".actuadores-list input[type='checkbox']");
  switches.forEach((sw) => {
    sw.addEventListener("change", manejarToggleActuador);
  });

  // estado inicial desde el backend
  cargarEstadoActuadores();
}

// --------- INIT GENERAL ---------

document.addEventListener("DOMContentLoaded", () => {
  initNavbarUser();

  // Sensores: cargar ahora y refrescar cada 1.5 s
  cargarSensores();
  setInterval(cargarSensores, 1500);

  // Actuadores (switches)
  initActuadores();
});