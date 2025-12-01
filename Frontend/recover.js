const form = document.getElementById("recover-form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("rec-email").value.trim();

  if (!email) {
    alert("Ingresa un correo.");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/recover", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    alert(data.message || "Solicitud procesada.");
  } catch (error) {
    alert("No se pudo conectar con el servidor.");
  }
});