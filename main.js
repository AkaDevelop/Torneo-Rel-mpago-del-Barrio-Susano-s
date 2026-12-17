import {
    crearEquipo,
    crearTabla,
    buscarEquipo,
    actualizarPuntos,
    registrarPartido

} from "./src/equipos.js";

import {
    ordenarTabla,
    formatearFila,
    formatearTabla,
    nombresInvictos,
    totalGoles,
    goleadorDelTorneo,
    goleadoresDeEquipo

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

const tablaDePrueba = [
    { nombre: "Tigres", pj: 3, pg: 1, pe: 1, pp: 1, gf: 4, gc: 4, dg: 0, pts: 4 },
    { nombre: "Leones", pj: 3, pg: 2, pe: 0, pp: 1, gf: 5, gc: 2, dg: 3, pts: 6 },
    { nombre: "Pumas", pj: 3, pg: 1, pe: 1, pp: 1, gf: 3, gc: 3, dg: 0, pts: 4 },
    { nombre: "Cóndores", pj: 3, pg: 1, pe: 2, pp: 0, gf: 2, gc: 1, dg: 1, pts: 5 },
    { nombre: "Búhos", pj: 3, pg: 0, pe: 1, pp: 2, gf: 1, gc: 5, dg: -4, pts: 1 },
];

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
            Columna_2: "10. Tabla sin formatear"
        },
        {
            Columna_1: "11. Identificar equipos invictos",
            Columna_2: "12. Calcular total de goles"
        },
        {
            Columna_1: "13. Identificar goleador del torneo",
            Columna_2: "14. Consultar goleadores de un equipo"
        },
    ]);


    let opMotorLogico

    while (true) {

        opMotorLogico = Number(prompts("Ingrese numero de opcion deseada: "))

        if (opMotorLogico < 0 || opMotorLogico > 14 || !Number.isInteger(opMotorLogico)) {
            console.log("opcion inexistente")
            continue
        }

        break

    }


    if (opMotorLogico == 1) {
        console.log("")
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
        console.log("")
        console.log("||--- Descripción por partido ---||");
        for (let partido of partidos) {
            console.log("")
            console.log("- ",describirPartido(partido))
        }
        continue
    }
    else if (opMotorLogico == 3) {
        console.log("")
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
        console.log("")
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
        console.log("")
        console.log("||--- Equipo creado ---||");
        console.table(crearEquipo(nombreEquipo));

        //Crear tabla
        console.log("")
        console.log("||--- Tabla creada ---||");
        const tabla = crearTabla([nombreEquipo, "Leones", "Pumas"]); //Ejemplo usando el equipo creado.
        console.table({ "Total de equipos": tabla.length });
        console.table(tabla);
        continue
    }
    else if (opMotorLogico == 6) {
        const nombreEquipo = prompts("Ingrese el nombre del equipo que desea buscar: ")
        console.log("")
        console.log("||--- Equipo buscado ---||");
        const tabla = crearTabla(nombresEquipos); //Aca se usa nombres de equipos de data.js
        console.table(buscarEquipo(tabla, nombreEquipo));
        continue
    }
    else if (opMotorLogico == 7) {
        console.log("")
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
        console.log("")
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
        console.log("")
        console.log("||------------------------------------||")
        console.log("||--- Tabla de posiciones ordenada ---||");
        console.log("||------------------------------------||")
        const ordenada = ordenarTabla(tablaDePrueba);
        for (const fila of formatearTabla(ordenada)) {
            console.log(fila);
        }
        continue
    }
    else if (opMotorLogico == 10) {
        console.log("")
        console.log("||--- la tabla original no cambió ---||");
        console.table(tablaDePrueba);
        continue
    }
    else if (opMotorLogico == 11) {
        console.log("")
        console.log("||--- Nombres de quipos invictos ---||");
        console.log(nombresInvictos(tablaDePrueba).join(", "));
        console.log("")
        continue
    }
    else if (opMotorLogico == 12) {
        console.log("");
        console.table({ "Total de goles": totalGoles(tablaDePrueba) });
        continue
    }
    else if (opMotorLogico == 13) {
        console.log("")
        console.log("||--- Máximo goleador del torneo ---||");
        const mejor = goleadorDelTorneo(goleadores);
        console.table({
            Nombre: mejor.nombre,
            Equipo: mejor.equipo,
            Goles: mejor.goles
        });
        continue
    }
    else if (opMotorLogico == 14) {
        console.log("")
        console.log("||--- Goleadores por equipo ---||");
        console.log(goleadoresDeEquipo(goleadores, "Deportivo Barrio").join(", "));
        console.log("")
        continue
    }
    else if (opMotorLogico == 0) {
        break
    }

}