// perfil.js

function getSavedEmail() {
  return localStorage.getItem("userEmail") || "user@test.cl";
}

function getSavedName() {
  return localStorage.getItem("userName") || "";
}

function getSavedTimezone() {
  return localStorage.getItem("userTimezone") || "America/Santiago";
}

function logout() {
  // Mantén solo lo que quieras; aquí no borramos el usuario completo
  localStorage.removeItem("isLoggedIn");
  window.location.href = "login.html";
}
window.logout = logout;

function initProfile() {
  // Navbar
  const navbarEmail = document.getElementById("navbar-email");
  if (navbarEmail) navbarEmail.textContent = getSavedEmail();

  // Datos básicos
  const profileEmail = document.getElementById("profile-email");
  if (profileEmail) profileEmail.textContent = getSavedEmail();

  const profileName = document.getElementById("profile-name");
  if (profileName) profileName.value = getSavedName();

  // Zona horaria
  const tzSelect = document.getElementById("timezone-select");
  if (tzSelect) {
    tzSelect.value = getSavedTimezone();
  }

  // Guardar datos de usuario (nombre)
  const formDatos = document.getElementById("form-datos-usuario");
  if (formDatos) {
    formDatos.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameValue = profileName ? profileName.value.trim() : "";
      localStorage.setItem("userName", nameValue);
      alert("Datos del usuario guardados correctamente.");
    });
  }

  // Cambiar contraseña (simulado)
  const formPassword = document.getElementById("form-password");
  if (formPassword) {
    formPassword.addEventListener("submit", (e) => {
      e.preventDefault();

      const current = document.getElementById("current-password").value.trim();
      const newPass = document.getElementById("new-password").value.trim();
      const confirm = document.getElementById("confirm-password").value.trim();

      if (!current || !newPass || !confirm) {
        alert("Completa todos los campos de contraseña.");
        return;
      }

      if (newPass !== confirm) {
        alert("La nueva contraseña y su confirmación no coinciden.");
        return;
      }

      // Aquí podrías llamar a un endpoint real:
      // fetch("http://localhost:3000/api/auth/change-password", { ... })
      alert("Contraseña actualizada (simulada en esta versión).");
      formPassword.reset();
    });
  }

  // Guardar zona horaria
  const formZona = document.getElementById("form-zona-horaria");
  if (formZona && tzSelect) {
    formZona.addEventListener("submit", (e) => {
      e.preventDefault();
      const tz = tzSelect.value;
      localStorage.setItem("userTimezone", tz);
      alert("Zona horaria actualizada a: " + tz);
    });
  }

  // Eliminar cuenta local
  const btnDelete = document.getElementById("btn-delete-account");
  if (btnDelete) {
    btnDelete.addEventListener("click", () => {
      const ok = confirm(
        "¿Seguro que quieres eliminar la cuenta en este dispositivo?\nSe borrarán los datos de sesión guardados localmente."
      );
      if (!ok) return;

      localStorage.removeItem("userEmail");
      localStorage.removeItem("userName");
      localStorage.removeItem("userTimezone");
      localStorage.removeItem("token");
      localStorage.removeItem("isLoggedIn");

      alert("Cuenta eliminada en este dispositivo.");
      window.location.href = "login.html";
    });
  }
}

document.addEventListener("DOMContentLoaded", initProfile);