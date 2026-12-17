function tipoResultado(golesLocales, golesVisitantes) {
    if (golesLocales === golesVisitantes) {
        return "empate"
    } else if (golesLocales > golesVisitantes) {
        return "local"
    } else {
        return "visitante"
    }
}

function describirPartido(partido) {
    const resultado = tipoResultado(partido.golesLocal, partido.golesVisitante);
    const descripcion = `${partido.local} ${partido.golesLocal} - ${partido.golesVisitante} ${partido.visitante}`;
    let detalle;
    if (resultado === "local") {
        detalle = `${partido.local} gana`;
    } else if (resultado === "visitante") {
        detalle = `${partido.visitante} gana`;
    } else {
        detalle = "empate";
    }
    return `${descripcion} → ${detalle}`;
}

function validarPartido(partido) {
    if (partido.local === partido.visitante) {
        throw new Error("Los equipos deben ser diferentes.");
    }
    if (
        !Number.isInteger(partido.golesLocal) ||
        !Number.isInteger(partido.golesVisitante)
    ) {
        throw new Error("Los goles deben ser números enteros.");
    }
    if (partido.golesLocal < 0 || partido.golesVisitante < 0) {
        throw new Error("Los goles no pueden ser negativos.");
    }
    return true;
}

function barraDeGoles(goles) {
    let marcador = ""
    for (let i = 0; i < goles; i++) {
        marcador += "●"
    }
    return marcador 
}

module.exports = {
    tipoResultado,
    describirPartido,
    validarPartido,
    barraDeGoles
};