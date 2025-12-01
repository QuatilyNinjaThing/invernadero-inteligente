// =================== SENSORES ===================
async function cargarSensores() {
  try {
    const res = await fetch("http://localhost:3000/api/sensors");
    const data = await res.json();

    document.getElementById("sensores").innerHTML = `
      <div class="sensor-row">
        <div class="sensor-icon">🌡</div>
        <div>
          <div class="sensor-main">Temperatura: ${data.temperatura} °C</div>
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
  } catch (error) {
    document.getElementById("sensores").innerText = "Error al cargar sensores";
  }
}

async function toggle(device) {
  try {
    await fetch("http://localhost:3000/api/actuators/toggle", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ device }),
    });

    alert(`Se cambió el estado de: ${device}`);
  } catch (error) {
    alert("Error al controlar el actuador");
  }
}

// =================== NAVEGACIÓN (Panel / Perfil / Config) ===================
const views = {
  panel: document.getElementById("view-panel"),
  perfil: document.getElementById("view-perfil"),
  config: document.getElementById("view-config"),
};

const navButtons = document.querySelectorAll(".nav-link");

function showView(viewName) {
  // mostrar/ocultar vistas
  Object.entries(views).forEach(([key, element]) => {
    if (!element) return;
    element.classList.toggle("hidden", key !== viewName);
  });

  // actualizar botón activo
  navButtons.forEach((btn) => {
    const isActive = btn.textContent.includes("Panel") && viewName === "panel"
      || btn.textContent.includes("Perfil") && viewName === "perfil"
      || btn.textContent.includes("Configuración") && viewName === "config";

    btn.classList.toggle("active", isActive);
  });
}

// hacemos accesible goTo() para los onclick del HTML
window.goTo = function (section) {
  showView(section);
};

// =================== PERFIL (datos de demo) ===================
const demoUser = {
  email: "user@test.cl",
  nombre: "Usuario Demo",
  createdAt: "2024-11-01",
};

const profileEmail = document.getElementById("profile-email");
const profileDataList = document.getElementById("profile-data");

if (profileEmail) {
  profileEmail.textContent = demoUser.email;
}

if (profileDataList) {
  profileDataList.innerHTML = `
    <li>Nombre: ${demoUser.nombre}</li>
    <li>Correo: ${demoUser.email}</li>
    <li>Fecha de creación: ${demoUser.createdAt}</li>
  `;
}

// ver/ocultar contraseña (demo visual)
const passwordInput = document.getElementById("profile-password");
const togglePasswordBtn = document.getElementById("toggle-password-btn");

if (passwordInput && togglePasswordBtn) {
  togglePasswordBtn.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    togglePasswordBtn.textContent = isPassword ? "Ocultar" : "Ver";
  });
}

// =================== CONFIGURACIÓN (guardar en localStorage) ===================
const themeSelect = document.getElementById("theme-select");
const alertsTemp = document.getElementById("alerts-temp");
const alertsHumidity = document.getElementById("alerts-humidity");
const saveConfigBtn = document.getElementById("save-config-btn");
const configStatus = document.getElementById("config-status");

// cargar configuración guardada
if (themeSelect && alertsTemp && alertsHumidity) {
  const saved = JSON.parse(localStorage.getItem("invernaderoConfig") || "{}");

  if (saved.theme) themeSelect.value = saved.theme;
  if (typeof saved.alertsTemp === "boolean") alertsTemp.checked = saved.alertsTemp;
  if (typeof saved.alertsHumidity === "boolean") alertsHumidity.checked = saved.alertsHumidity;
}

if (saveConfigBtn) {
  saveConfigBtn.addEventListener("click", () => {
    const config = {
      theme: themeSelect.value,
      alertsTemp: alertsTemp.checked,
      alertsHumidity: alertsHumidity.checked,
    };
    localStorage.setItem("invernaderoConfig", JSON.stringify(config));
    if (configStatus) {
      configStatus.textContent = "Configuración guardada ✔";
      setTimeout(() => (configStatus.textContent = ""), 2000);
    }
  });
}

// =================== LOGOUT ===================
window.logout = function () {
  // aquí podrías limpiar localStorage si usas tokens, etc.
  window.location.href = "login.html";
};

// =================== INICIALIZACIÓN ===================

// Panel visible por defecto
showView("panel");

// sensores en loop
setInterval(cargarSensores, 1500);
cargarSensores();