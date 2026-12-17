# ⚽ Torneo Relámpago del Barrio

Sistema de gestión y análisis de resultados de un torneo relámpago de microfútbol, desarrollado en JavaScript con Node.js.

El proyecto permite validar resultados de partidos, descartar registros incorrectos, construir automáticamente una tabla de posiciones y generar estadísticas generales del campeonato.

## 📌 Descripción del proyecto

El comité organizador de un torneo de microfútbol registró manualmente los resultados de los encuentros. Sin embargo, algunos registros contienen inconsistencias, como goles negativos, valores decimales y equipos enfrentándose a sí mismos.

Para solucionar este problema, se desarrolló una aplicación de consola que procesa los resultados, identifica los registros inválidos y genera información estadística a partir de los partidos válidos.

El torneo está compuesto por cuatro equipos:

- Los Halcones
- Rayo Azul
- Deportivo Barrio
- Furia Roja

## 🎯 Objetivos

- Validar los resultados de los encuentros antes de procesarlos.
- Identificar y descartar partidos con información incorrecta.
- Construir y actualizar dinámicamente la tabla de posiciones.
- Organizar los equipos según los criterios oficiales de clasificación.
- Identificar los equipos invictos y el goleador del torneo.
- Generar un resumen estadístico del campeonato.

## 🛠️ Tecnologías utilizadas

| Tecnología | Utilidad |
|---|---|
| JavaScript | Lenguaje de programación |
| Node.js | Entorno de ejecución |
| Git | Control de versiones |
| GitHub | Repositorio y colaboración |

## 📂 Estructura del proyecto

```text
torneo-relampago/
│
├── README.md
├── datos.js
├── main.js
│
├── src/
│   ├── resultados.js
│   ├── equipos.js
│   └── reportes.js
│
└── pruebas/
    ├── pruebaA.js
    ├── pruebaB.js
    └── pruebaC.js
```

### Descripción de los archivos

| Archivo | Responsabilidad |
|---|---|
| `datos.js` | Contiene los equipos, partidos y goleadores del torneo. |
| `main.js` | Integra los módulos y ejecuta el programa principal. |
| `src/resultados.js` | Valida, describe y representa gráficamente los resultados. |
| `src/equipos.js` | Crea los equipos, construye la tabla y registra los partidos. |
| `src/reportes.js` | Ordena la clasificación y genera las estadísticas. |
| `pruebas/` | Contiene los archivos utilizados para comprobar cada módulo. |

## ⚙️ Funcionalidades

### 1. Validación de partidos

Comprueba que los encuentros cumplan las siguientes condiciones:

- Un equipo no puede enfrentarse a sí mismo.
- Los goles deben ser números enteros.
- Los goles no pueden ser negativos.

Los partidos que incumplen alguna condición se descartan mediante el manejo de errores con `try...catch`.

### 2. Gestión de equipos

Construye una tabla de posiciones con las siguientes estadísticas:

| Abreviatura | Descripción |
|---|---|
| PJ | Partidos jugados |
| PG | Partidos ganados |
| PE | Partidos empatados |
| PP | Partidos perdidos |
| GF | Goles a favor |
| GC | Goles en contra |
| DG | Diferencia de goles |
| PTS | Puntos obtenidos |

Sistema de puntuación:

- Victoria: 3 puntos.
- Empate: 1 punto.
- Derrota: 0 puntos.

### 3. Generación de reportes

El sistema permite:

- Ordenar la tabla de posiciones.
- Formatear la clasificación de los equipos.
- Identificar los equipos invictos.
- Calcular el total de goles.
- Identificar al goleador del torneo.
- Consultar los goleadores de un equipo específico.

### 4. Resumen del campeonato

Al ejecutar el programa principal se presenta:

- Resultados de los partidos válidos.
- Partidos descartados y sus respectivos motivos.
- Cantidad de partidos válidos y descartados.
- Tabla de posiciones.
- Representación gráfica de los goles mediante caracteres.
- Nombre del equipo campeón.
- Equipos invictos.
- Total y promedio de goles.
- Goleador del torneo.
- Goleadores del equipo campeón.

## 🚀 Instalación y ejecución

### Requisitos previos

- Tener instalado Node.js (versión LTS recomendada).
- Tener Git instalado.
- Contar con acceso al repositorio.

### 1. Clonar el repositorio

```bash
git clone https://github.com/AkaDevelop/Torneo-Rel-mpago-del-Barrio-Susano-s
```

### 2. Ingresar al proyecto

```bash
cd torneo-relampago
```

### 3. Ejecutar el programa

```bash
node main.js
```

### 4. Ejecutar las pruebas individuales

Para comprobar el funcionamiento de cada módulo:

```bash
node pruebas/pruebaA.js
node pruebas/pruebaB.js
node pruebas/pruebaC.js
```

No se requieren dependencias externas para ejecutar el proyecto.

## 🧠 Conceptos de programación aplicados

Este proyecto integra los conocimientos de algoritmia correspondientes a las semanas 1 y 2.

**Fundamentos de programación:**

- Variables y constantes.
- Operadores aritméticos, lógicos y de comparación.
- Estructuras condicionales (`if`, `else if`, `else`).
- Ciclos (`for` y `for...of`).
- Funciones y valores de retorno.
- Manejo de errores (`throw`, `try` y `catch`).

**Estructuras de datos:**

- Objetos y propiedades.
- Arreglos.
- Recorridos y búsqueda lineal.
- Modificación de objetos por referencia.

**Métodos de arreglos:**

- `map()`
- `filter()`
- `reduce()`
- `sort()`

**Modularización:**

- Exportación de funciones mediante `module.exports`.
- Importación de módulos mediante `require()`.
- Separación de responsabilidades.

## 📏 Restricciones técnicas

Para cumplir con los objetivos de aprendizaje, se establecieron las siguientes restricciones:

- El módulo `equipos.js` utiliza exclusivamente ciclos para recorrer y procesar los arreglos. No utiliza `find`, `filter`, `map`, `forEach` ni `reduce`.
- El módulo `reportes.js` utiliza métodos de arreglos (`map`, `filter`, `reduce` y `sort`) sin utilizar ciclos explícitos.
- El módulo `resultados.js` implementa la validación mediante estructuras condicionales y manejo de errores.
- Cada módulo exporta sus funciones para permitir la integración con el programa principal.

## 👥 Integrantes del equipo

*EQUIPO - SUSANOO*

| Integrante | Responsabilidad |
|---|---|
| Alejandro Bedoya Cuervo | resultados.js |
| Paola Andrea García Tangarife | Líder del equipo - equipos.js|
| Juan Daniel Cuartas Jiménez | Github workspace manager and tester, main.js|
| Santiago Alzate | reportes.js |


## 🤝 Trabajo colaborativo

El desarrollo se realiza mediante Git y GitHub, distribuyendo las responsabilidades entre los integrantes.

Se utiliza un enfoque de modularización para facilitar el trabajo paralelo, las pruebas individuales y la integración de los componentes.

Cada integrante participa en el desarrollo y debe comprender el funcionamiento general del proyecto, independientemente de la parte que tenga asignada.

## 📚 Recursos de aprendizaje

- [JavaScript.info](https://es.javascript.info/)
- [Documentación de JavaScript en MDN](https://developer.mozilla.org/es/docs/Web/JavaScript)
- [Aprende JavaScript](https://aprendejavascript.dev)
- [Node.js](https://nodejs.org/)

---

**Proyecto académico desarrollado en equipo como parte de la actividad de Algoritmia 2.**