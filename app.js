document.addEventListener("DOMContentLoaded", () => {
  const datosA = [
    {pos: 1, equipo: "Libertad", pts: 0},
    {pos: 2, equipo: "Comunicaciones", pts: 0},
    {pos: 3, equipo: "Villa Adela", pts: 0},
    {pos: 4, equipo: "Santa María", pts: 0},
    {pos: 5, equipo: "Colegiales", pts: 0},
    {pos: 6, equipo: "Constitución", pts: 0},
    {pos: 7, equipo: "9 de Julio", pts: 0},
    {pos: 8, equipo: "La Bianca", pts: 0},
    {pos: 9, equipo: "Nebel", pts: 0},
    {pos: 10, equipo: "Real Concordia", pts: 0},
    {pos: 11, equipo: "Victoria", pts: 0},
    {pos: 12, equipo: "Alberdi", pts: 0},
  ];

  const datosB = [
    {pos: 1, equipo: "Sarmiento", pts: 0},
    {pos: 2, equipo: "Salto Grande", pts: 0},
    {pos: 3, equipo: "San Martín", pts: 0},
    {pos: 4, equipo: "Ancel", pts: 0},
    {pos: 5, equipo: "Ferro", pts: 0},
    {pos: 6, equipo: "Estudiantes", pts: 0},
    {pos: 7, equipo: "Los Charrúas", pts: 0},
    {pos: 8, equipo: "Juventud Unida", pts: 0},
    {pos: 9, equipo: "Mons. Rosch", pts: 0},
    {pos: 10, equipo: "Unión", pts: 0},
    {pos: 11, equipo: "El Olimpo", pts: 0},
    {pos: 12, equipo: "Athletic Club", pts: 0},
    {pos: 13, equipo: "Wanderer’s", pts: 0},
    {pos: 14, equipo: "Zorraquín", pts: 0},
  ];

  const fecha = [
    {dia: "Sábado 9/11", hora: "16:00", local: "Libertad", visitante: "Wanderer’s", estadio: "Libertad"},
    {dia: "Sábado 9/11", hora: "18:00", local: "Victoria", visitante: "Colegiales", estadio: "Victoria"},
    {dia: "Domingo 10/11", hora: "15:30", local: "Comunicaciones", visitante: "Salto Grande", estadio: "Nora Petrilli"},
    {dia: "Domingo 10/11", hora: "17:30", local: "Juventud Unida", visitante: "Real Concordia", estadio: "Parque Mitre"},
  ];

  const btnA = document.getElementById("btnA");
  const btnB = document.getElementById("btnB");
  const btnFecha = document.getElementById("btnFecha");
  const contenedor = document.getElementById("contenido");

  function mostrarTabla(datos, titulo) {
    let html = `<h2>${titulo}</h2>`;
    html += `<table><thead><tr><th>Pos</th><th>Equipo</th><th>Puntos</th></tr></thead><tbody>`;
    datos.forEach(d => {
      html += `<tr><td>${d.pos}</td><td>${d.equipo}</td><td>${d.pts}</td></tr>`;
    });
    html += `</tbody></table>`;
    contenedor.innerHTML = html;
  }

  function mostrarFecha() {
    let html = `<h2>Programación de la Fecha</h2>`;
    html += `<table><thead><tr><th>Día</th><th>Hora</th><th>Local</th><th>Visitante</th><th>Estadio</th></tr></thead><tbody>`;
    fecha.forEach(p => {
      html += `<tr>
        <td>${p.dia}</td>
        <td>${p.hora}</td>
        <td>${p.local}</td>
        <td>${p.visitante}</td>
        <td>${p.estadio}</td>
      </tr>`;
    });
    html += `</tbody></table>`;
    contenedor.innerHTML = html;
  }

  btnA.addEventListener("click", () => mostrarTabla(datosA, "División A"));
  btnB.addEventListener("click", () => mostrarTabla(datosB, "División B"));
  btnFecha.addEventListener("click", mostrarFecha);

  // Mostrar por defecto División A
  mostrarTabla(datosA, "División A");
});
