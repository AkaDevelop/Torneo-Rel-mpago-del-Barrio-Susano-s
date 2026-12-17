import {

} from "./src/equipos.js";

import {

} from "./src/reportes.js"

import {
    tipoResultado,
    describirPartido,
    validarPartido,
    barraDeGoles

} from "./src/resultados.js"

import promptSync from 'prompt-sync';
export const prompts = promptSync();

while (true) {
    console.log("Seleccione una de las opciones: ")
    console.table([
        {
            Columna_1: "1. Validar resultados de partidos",
            Columna_2: "2. Describir el resultado de cada partido"
        },
        {
            Columna_1: "3. Descartar partidos con errores",
            Columna_2: "4. Generar barra visual de goles"
        },
        {
            Columna_1: "5. Crear equipos y tabla de posiciones",
            Columna_2: "6. Buscar equipos por nombre"
        },
        {
            Columna_1: "7. Registrar partidos válidos",
            Columna_2: "8. Actualizar estadísticas y puntos"
        },
        {
            Columna_1: "9. Ordenar tabla de posiciones",
            Columna_2: "10. Formatear tabla de posiciones"
        },
        {
            Columna_1: "11. Identificar equipos invictos",
            Columna_2: "12. Calcular total de goles"
        },
        {
            Columna_1: "13. Identificar goleador del torneo",
            Columna_2: "14. Consultar goleadores de un equipo"
        },
        {
            Columna_1: "15. Identificar campeón del torneo",
            Columna_2: "16. Calcular promedio de goles por partido"
        }
    ]);


    let opMotorLogico

    while (true) {

        opMotorLogico = Number(prompts("Ingrese numero de opcion deseada "))

        if (opMotorLogico < 0 || opMotorLogico > 15 || !Number.isInteger(opMotorLogico)) {
            console.log("opcion inexistente")
            continue
        }

        break

    }


    if (opMotorLogico == 1) {
        console.log("||--- Tipo de resultado ---||");

        console.table({ "Tipo": tipoResultado(2, 0), "Resultado": "2 - 0" });
        console.table({ "Tipo": tipoResultado(1, 3), "Resultado": "1 - 3" });
        console.table({ "Tipo": tipoResultado(2, 2), "Resultado": "2 - 2" });
        continue
    }

    else if (opMotorLogico == 2) {
        console.log("||--- Descripción por partido ---||");

        console.log(describirPartido({
            local: "Tigres",
            visitante: "Leones",
            golesLocal: 2,
            golesVisitante: 0
        }));

        console.log(describirPartido({
            local: "Tigres",
            visitante: "Leones",
            golesLocal: 1,
            golesVisitante: 4
        }));

        console.log(describirPartido({
            local: "Tigres",
            visitante: "Leones",
            golesLocal: 3,
            golesVisitante: 3
        }));

        continue
    }
    else if (opMotorLogico == 3) {
        console.log("||--- Validación por partido ---||");
        const pruebasValidacion = [
            {
                local: "Tigres",
                visitante: "Leones",
                golesLocal: 2,
                golesVisitante: 1
            },
            {
                local: "Tigres",
                visitante: "Tigres",
                golesLocal: 1,
                golesVisitante: 0
            },
            {
                local: "Tigres",
                visitante: "Leones",
                golesLocal: "2",
                golesVisitante: 1
            },
            {
                local: "Tigres",
                visitante: "Leones",
                golesLocal: 0,
                golesVisitante: -3
            }
        ];
        for (const partido of pruebasValidacion) {
            try {
                validarPartido(partido);
                console.log("Válido");
            } catch (error) {
                console.log(`Inválido: ${error.message}`);
            }
        }
        continue
    }
    else if (opMotorLogico == 4) {
        console.log("||--- Barra de goles ---||");

        console.table({ Marcador: barraDeGoles(5) });
        console.table({ Marcador: barraDeGoles(1) });
        console.table({ Marcador: barraDeGoles(0) });
        continue
    }
    else if (opMotorLogico == 5) {
        continue
    }
    else if (opMotorLogico == 6) {
        continue
    }
    else if (opMotorLogico == 7) {
        continue
    }
    else if (opMotorLogico == 8) {
        continue
    }
    else if (opMotorLogico == 9) {
        continue
    }
    else if (opMotorLogico == 10) {
        continue
    }
    else if (opMotorLogico == 11) {
        continue
    }
    else if (opMotorLogico == 12) {
        continue
    }
    else if (opMotorLogico == 13) {
        continue
    }
    else if (opMotorLogico == 14) {
        continue
    }
    else if (opMotorLogico == 15) {
        continue
    }
    else if (opMotorLogico == 0) {
        break
    }

}