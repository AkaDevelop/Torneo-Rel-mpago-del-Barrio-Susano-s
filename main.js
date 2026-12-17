import {
    crearEquipo,
    crearTabla,
    buscarEquipo,
    actualizarPuntos,
    registrarPartido

} from "./src/equipos.js";

import {

} from "./src/reportes.js"

import {
    tipoResultado,
    describirPartido,
    validarPartido,
    barraDeGoles

} from "./src/resultados.js"

import {
    nombresEquipos,
    partidos,
    goleadores
} from "./datos.js"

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

        opMotorLogico = Number(prompts("Ingrese numero de opcion deseada: "))

        if (opMotorLogico < 0 || opMotorLogico > 15 || !Number.isInteger(opMotorLogico)) {
            console.log("opcion inexistente")
            continue
        }

        break

    }


    if (opMotorLogico == 1) {
        console.log("||--- Tipo de resultado ---||");
        for (let partido of partidos) {
            if (partido.golesLocal < 0 || partido.golesVisitante < 0) {
                continue
            }
            console.table({
                "Equipos": `${partido.local} vs ${partido.visitante}`,
                "Tipo de ganador": tipoResultado(partido.golesLocal, partido.golesVisitante),
                "Resultado": `${partido.golesLocal.toFixed(0)} - ${partido.golesVisitante.toFixed(0)}`,
            }
            );
        }
        continue
    }

    else if (opMotorLogico == 2) {
        console.log("||--- Descripción por partido ---||");
        for (let partido of partidos) {
            console.log(describirPartido(partido))
        }
        continue
    }
    else if (opMotorLogico == 3) {
        console.log("||--- Validación por partido ---||");
        for (const partido of partidos) {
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

        for (let partido of partidos) {
            if (partido.golesLocal < 0 || partido.golesVisitante < 0) {
                continue
            }
            console.table({
                "Equipos": `${partido.local} vs ${partido.visitante}`,
                "Marcador local": barraDeGoles(partido.golesLocal.toFixed(0)),
                "Marcador visitante": barraDeGoles(partido.golesVisitante.toFixed(0)),

            });
        }
        continue
    }
    else if (opMotorLogico == 5) {
        //Crear equipo
        const nombreEquipo = prompts("Ingrese el nombre del equipo que desea crear: ") //Se agrega una entrada.
        console.log("||--- Equipo creado ---||");
        console.table(crearEquipo(nombreEquipo));

        //Crear tabla
        console.log("||--- Tabla creada ---||");
        const tabla = crearTabla([nombreEquipo, "Leones", "Pumas"]); //Ejemplo usando el equipo creado.
        console.table({ "Total de equipos": tabla.length });
        console.table(tabla);
        continue
    }
    else if (opMotorLogico == 6) {
        const nombreEquipo = prompts("Ingrese el nombre del equipo que desea buscar: ")
        console.log("||--- Equipo buscado ---||");
        const tabla = crearTabla(["Tigres", "Leones", "Pumas"]);
        console.table(buscarEquipo(tabla, nombreEquipo));
        continue
    }
    else if (opMotorLogico == 7) {
        console.log("||--- Registros de los partidos ---||");
        const tabla = crearTabla(["Tigres", "Leones", "Pumas"]);
        registrarPartido(tabla, { local: "Tigres", visitante: "Leones", golesLocal: 3, golesVisitante: 1 });
        registrarPartido(tabla, { local: "Pumas", visitante: "Tigres", golesLocal: 2, golesVisitante: 2 });
        registrarPartido(tabla, { local: "Leones", visitante: "Pumas", golesLocal: 0, golesVisitante: 1 });
        for (const nombre of ["Tigres", "Leones", "Pumas"]) {
            const e = buscarEquipo(tabla, nombre);
            console.table({
                Equipo: e.nombre,
                PJ: e.pj,
                G: e.pg,
                E: e.pe,
                P: e.pp,
                GF: e.gf,
                GC: e.gc,
                DG: e.dg,
                PTS: e.pts
            });
        }
        continue
    }
    else if (opMotorLogico == 8) {
        let equipoCreado = crearEquipo("Huila")
        console.log("||--- Estadísticas actualizadas ---||");
        equipoCreado.pg = 3       //Se agrega la prueba faltante.
        equipoCreado.pe = 1       // Se modifican los valores que necesita actualizar puntos.
        equipoCreado.gf = 30      // Para no hacer la prueba con valores nulos.
        equipoCreado.gc = 15

        //Antes
        console.table(equipoCreado)
        actualizarPuntos(equipoCreado)

        //Después
        console.table(equipoCreado);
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