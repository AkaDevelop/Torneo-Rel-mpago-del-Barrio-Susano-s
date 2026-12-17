function tipoResultado(golesLocales, golesVisitantes) {
    if (golesLocales === golesVisitantes) {
        return "empate"
    } else if (golesLocales > golesVisitantes) {
        return "local"
    } else {
        return "visitante"
    }
}