// Turnos Médicos - v0.1
// Funcionalidad básica: listado inicial de turnos y alta de nuevos turnos.

const CLAVE = "turnos";

const turnosIniciales = [
  { paciente: "Ana Gómez", especialidad: "Clínica médica", fecha: "2026-12-10", hora: "09:00" },
  { paciente: "Juan Pérez", especialidad: "Pediatría", fecha: "2026-12-10", hora: "10:30" },
  { paciente: "María López", especialidad: "Cardiología", fecha: "2026-12-11", hora: "11:00" }
];

function cargarTurnos() {
  const guardados = localStorage.getItem(CLAVE);
  return guardados ? JSON.parse(guardados) : turnosIniciales;
}

function guardarTurnos(turnos) {
  localStorage.setItem(CLAVE, JSON.stringify(turnos));
}

let turnos = cargarTurnos();

function mostrarTurnos() {
  const tabla = document.getElementById("tabla-turnos");
  tabla.innerHTML = "";
  turnos.forEach((t) => {
    const fila = document.createElement("tr");
    [t.paciente, t.especialidad, t.fecha, t.hora].forEach((valor) => {
      const celda = document.createElement("td");
      celda.textContent = valor;
      fila.appendChild(celda);
    });
    tabla.appendChild(fila);
  });
}

document.getElementById("form-turno").addEventListener("submit", (e) => {
  e.preventDefault();
  turnos.push({
    paciente: document.getElementById("paciente").value,
    especialidad: document.getElementById("especialidad").value,
    fecha: document.getElementById("fecha").value,
    hora: document.getElementById("hora").value
  });
  guardarTurnos(turnos);
  mostrarTurnos();
  e.target.reset();
});

mostrarTurnos();
