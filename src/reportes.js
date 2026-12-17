
function ordenarTabla(tabla) {
  return [...tabla].sort(
    (a, b) =>
      b.pts - a.pts ||
      b.dg - a.dg ||
      b.gf - a.gf ||
      a.nombre.localeCompare(b.nombre)
  );
}

function formatearFila(equipo, posicion) {
  const dg = equipo.dg > 0 ? `+${equipo.dg}` : `${equipo.dg}`;
  return `${posicion}. ${equipo.nombre} | PJ ${equipo.pj} | G ${equipo.pg} | E ${equipo.pe} | P ${equipo.pp} | DG ${dg} | PTS ${equipo.pts}`;
}

function formatearTabla(tablaOrdenada) {
  return tablaOrdenada.map((equipo, i) => formatearFila(equipo, i + 1));
}

function nombresInvictos(tabla) {
  return tabla.filter((equipo) => equipo.pp === 0).map((equipo) => equipo.nombre);
}

function totalGoles(tabla) {
  return tabla.reduce((suma, equipo) => suma + equipo.gf, 0);
}

function goleadorDelTorneo(goleadores) {
  return [...goleadores].sort(
    (a, b) => b.goles - a.goles || a.nombre.localeCompare(b.nombre)
  )[0];
}

function goleadoresDeEquipo(goleadores, equipo) {
  return goleadores.filter((g) => g.equipo === equipo).map((g) => g.nombre);
}

module.exports = { ordenarTabla, formatearFila, formatearTabla, nombresInvictos, totalGoles, goleadorDelTorneo, goleadoresDeEquipo };