const btnCheck = document.getElementById("btn-check");
const formSaludo = document.getElementById("form-saludo");
const inputNombre = document.getElementById("input-nombre");
const inputBaseUrl = document.getElementById("input-base-url");
const output = document.getElementById("output");
const statusPill = document.getElementById("status-pill");

function getEndpointUrl() {
  const base = inputBaseUrl.value.trim().replace(/\/+$/, "");
  return base ? `${base}/api/hola` : "/api/hola";
}

function setStatus(type, label) {
  statusPill.className = `status-pill ${type}`;
  statusPill.textContent = label;
}

async function callApi(options = {}) {
  const url = getEndpointUrl();
  setStatus("idle", "Cargando...");

  try {
    const response = await fetch(url, options);
    const data = await response.json();

    if (response.ok) {
      setStatus("ok", `HTTP ${response.status} OK`);
    } else {
      setStatus("error", `HTTP ${response.status}`);
    }

    output.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    setStatus("error", "Error de red");
    output.textContent = JSON.stringify(
      {
        error: "No se pudo conectar con el backend",
        detalle: error.message,
        url,
      },
      null,
      2
    );
  }
}

btnCheck.addEventListener("click", () => {
  callApi({ method: "GET" });
});

formSaludo.addEventListener("submit", (event) => {
  event.preventDefault();
  const nombre = inputNombre.value.trim();
  callApi({
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre }),
  });
});
