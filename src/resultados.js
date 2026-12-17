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