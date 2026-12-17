import {

} from "./src/equipos.js";

import {

} from "./src/reportes.js"

import {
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
        continue
    }

    else if (opMotorLogico == 2) {
        continue
    }
    else if (opMotorLogico == 3) {
        continue
    }
    else if (opMotorLogico == 4) {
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