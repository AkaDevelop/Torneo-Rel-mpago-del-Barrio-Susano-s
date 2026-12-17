const { nombresEquipos, partidos, goleadores } = require("../datos.js");

//paso 1 crearEquipo(nombre)
function crearEquipo(nombre) {
    return {
        nombre: nombre,
        pj: 0,
        pg: 0,
        pe: 0,
        pp: 0,
        gf: 0,
        gc: 0,
        dg: 0,
        pts: 0

    };

}

//paso 2 crearTabla(nombres)

function crearTabla(nombres) {
   let tabla = [];
    for(let nombre of nombres) {
        tabla.push(crearEquipo(nombre));
    }
    return tabla;
 }


//paso 3 buscarEquipo(tabla, nombre)

function buscarEquipo(tabla, nombre) { 

for (let i= 0; i < tabla.length; i++) {
    let equipo = tabla[i];
    if (equipo.nombre === nombre) {
        return equipo;
    }
}
return null;
}
    
// paso 4 actualizarPuntos(equipo)
function actualizarPuntos(equipo) {

    equipo.pts = equipo.pg * 3 + equipo.pe;
    equipo.dg = equipo.gf - equipo.gc;
}


//paso 5 registrarPartido(tabla, partido)
function registrarPartido(tabla, partido) {
    
    let local = buscarEquipo(tabla, partido.local);
    let visitante = buscarEquipo(tabla, partido.visitante);
    local.pj++;
    visitante.pj++;

    local.gf += partido.golesLocal;
    local.gc += partido.golesVisitante;
    visitante.gf += partido.golesVisitante;
    visitante.gc += partido.golesLocal;

    if (partido.golesLocal > partido.golesVisitante) {
        local.pg++;
        visitante.pp++;
    } else if (partido.golesLocal < partido.golesVisitante) {
        visitante.pg++;
        local.pp++;
    } else {
        local.pe++;
        visitante.pe++;
    }

    actualizarPuntos(local);
    actualizarPuntos(visitante);
}




module.exports = { crearEquipo, crearTabla, buscarEquipo, actualizarPuntos, registrarPartido };