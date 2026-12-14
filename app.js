/* EJERCICIO 1: Alternancia de color entre caja y sección */

let isSectionGreen = false;

function cambiarColor() {
    const section = document.getElementById("ejercicio-1");
    const box = document.getElementById("caja-ejercicio-1");
    if (!section || !box) return;

    if (!isSectionGreen) {
        section.style.backgroundColor = "green";
        box.style.backgroundColor = "white";
        console.log("se pulsó el botón para cambiar el color del fondo a green");
        isSectionGreen = true;
    } else {
        section.style.backgroundColor = "white";
        box.style.backgroundColor = "green";
        console.log("se pulsó el botón para cambiar el color del fondo a white");
        isSectionGreen = false;
    }
}

// Compatibilidad con versiones previas
function changeExerciseColor(colorName, hexColor) {
    cambiarColor();
}


/* EJERCICIO JAVASCRIPT: Cajas, formas, colores y array de logs */

let currentShape = "redondo"; // estado inicial redondo
let currentColor = "rojo";   // estado inicial rojo
let consoleLogsArray = [];

function logAndStore(msg) {
    console.log(msg);
    consoleLogsArray.push(msg);
    renderLogs();
}

function renderLogs() {
    const logsList = document.getElementById("js-logs-list");
    if (!logsList) return;

    let html = "";
    for (let i = 0; i < consoleLogsArray.length; i++) {
        html += `<li>${consoleLogsArray[i]}</li>`;
    }
    logsList.innerHTML = html;
}

function setShape(shape) {
    const box1 = document.getElementById("js-box-1");
    const box2 = document.getElementById("js-box-2");
    if (!box1 || !box2) return;

    if (shape === "cuadrado") {
        if (currentShape === "cuadrado") {
            logAndStore("La forma ya es cuadrada");
        } else {
            box1.classList.remove("js-round");
            box1.classList.add("js-cuadrado");
            box2.classList.remove("js-round");
            box2.classList.add("js-cuadrado");
            currentShape = "cuadrado";
            logAndStore("Se ha cambiado la forma a cuadrada");
        }
    } else if (shape === "redondo") {
        if (currentShape === "redondo") {
            logAndStore("La forma ya es redonda");
        } else {
            box1.classList.remove("js-cuadrado");
            box1.classList.add("js-round");
            box2.classList.remove("js-cuadrado");
            box2.classList.add("js-round");
            currentShape = "redondo";
            logAndStore("Se ha cambiado la forma a redonda");
        }
    }
}

function setColor(color) {
    const box1 = document.getElementById("js-box-1");
    const box2 = document.getElementById("js-box-2");
    if (!box1 || !box2) return;

    if (color === "rojo") {
        if (currentColor === "rojo") {
            logAndStore("El color ya es rojo");
        } else {
            box1.classList.remove("js-azul");
            box1.classList.add("js-red");
            box2.classList.remove("js-azul");
            box2.classList.add("js-red");
            currentColor = "rojo";
            logAndStore("Se ha cambiado el color a rojo");
        }
    } else if (color === "azul") {
        if (currentColor === "azul") {
            logAndStore("El color ya es azul");
        } else {
            box1.classList.remove("js-red");
            box1.classList.add("js-azul");
            box2.classList.remove("js-red");
            box2.classList.add("js-azul");
            currentColor = "azul";
            logAndStore("Se ha cambiado el color a azul");
        }
    }
}


/* EJERCICIO 2: Gestión de Equipos y Puntos */

let teamsData = [
    { team: "UD Las Palmas", points: 10 },
    { team: "Real Madrid", points: 12 },
    { team: "FC Barcelona", points: 15 },
    { team: "Atlético de Madrid", points: 9 }
];

function renderTeams() {
    const container = document.getElementById("teams-container");
    if (!container) return;

    let html = "";
    for (let i = 0; i < teamsData.length; i++) {
        html += `
            <article class="team-card">
                <h3>${teamsData[i].team}</h3>
                <p>${teamsData[i].points} puntos</p>
            </article>
        `;
    }
    container.innerHTML = html;
}

function addTeam() {
    const teamInput = document.getElementById("team-name");
    const pointsInput = document.getElementById("team-points");

    if (!teamInput || !pointsInput) return;

    const team = teamInput.value.trim();
    const points = pointsInput.value.trim();

    if (!team || points === "" || isNaN(points)) {
        console.log("Faltan datos");
        return;
    }

    const pointsNumber = Number(points);
    teamsData.push({ team: team, points: pointsNumber });
    console.log(`Se ha añadido el equipo ${team}`);
    renderTeams();

    teamInput.value = "";
    pointsInput.value = "";
}

// Inicializar listado
document.addEventListener("DOMContentLoaded", () => {
    renderTeams();
    renderLogs();
});
renderTeams();
