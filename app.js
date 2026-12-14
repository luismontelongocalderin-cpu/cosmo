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
});
renderTeams();
