const form = document.getElementById("register-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("reg-email").value.trim();
  const password = document.getElementById("reg-password").value.trim();

  if (!email || !password) {
    alert("Completa todos los campos.");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const err = await res.json();
      alert(err.error || "No se pudo crear la cuenta.");
      return;
    }

    alert("Cuenta creada correctamente.");
    window.location.href = "login.html";
  } catch (error) {
    alert("Error de conexión con el servidor.");
  }
});