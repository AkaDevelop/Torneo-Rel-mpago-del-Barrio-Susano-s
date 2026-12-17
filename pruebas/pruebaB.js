import { crearEquipo, crearTabla, buscarEquipo, registrarPartido, actualizarPuntos } from "../src/equipos.js";
//Se soluciona el problema de dependencias requiere jamas se mezcla con ES MODULE....

let equipoCreado = crearEquipo("Tigres"); //Linea necesaria para varias funciones, factorizacion leve.

console.log("--- crearEquipo ---");
console.log(JSON.stringify(equipoCreado)); //Se modifica esta linea para poder ejecutar la prueba.

console.log("--- crearTabla ---");
const tabla = crearTabla(["Tigres", "Leones", "Pumas"]);
console.log(tabla.length);
console.log(tabla[2]); //Pide devolver el objeto completo no solo el nombre.


console.log("--- actualizarPuntos ---");
equipoCreado.pg = 3       //Se agrega la prueba faltante.
equipoCreado.pe = 1       // Se modifican los valores que necesita actualizar puntos.
equipoCreado.gf = 30      // Para no hacer la prueba con valores nulos.
equipoCreado.gc = 15
actualizarPuntos(equipoCreado)
console.log(JSON.stringify(equipoCreado));

console.log("--- buscarEquipo ---");
console.log(buscarEquipo(tabla, "Leones").nombre);
console.log(buscarEquipo(tabla, "Águilas"));

console.log("--- registrarPartido ---");
registrarPartido(tabla, { local: "Tigres", visitante: "Leones", golesLocal: 3, golesVisitante: 1 });
registrarPartido(tabla, { local: "Pumas", visitante: "Tigres", golesLocal: 2, golesVisitante: 2 });
registrarPartido(tabla, { local: "Leones", visitante: "Pumas", golesLocal: 0, golesVisitante: 1 });
for (const nombre of ["Tigres", "Leones", "Pumas"]) {
  const e = buscarEquipo(tabla, nombre);
  console.log(`${e.nombre}: PJ ${e.pj} G ${e.pg} E ${e.pe} P ${e.pp} GF ${e.gf} GC ${e.gc} DG ${e.dg} PTS ${e.pts}`);
}