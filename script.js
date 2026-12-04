// Toggle the mobile menu by adding or removing the "open" class
const menuButton = document.querySelector("#menu-button");
const mainNav = document.querySelector("#main-nav");

menuButton.addEventListener("click", function () {
    mainNav.classList.toggle("open");
});

// Close the menu after clicking a link (mobile)
mainNav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
        mainNav.classList.remove("open");
    }
});


let isDay = false;

function toggleSun() {
    const sunSection = document.getElementById("sun");
    isDay = !isDay;
    sunSection.classList.toggle("is-day", isDay);

    if (isDay) {
        console.log("Ahora es de día, el sol está brillando");
    } else {
        console.log("Ahora es de noche, el sol se ha ocultado");
    }
}

function listenOnSunButton() {
    const sunButton = document.getElementById("sun-button");
    sunButton.addEventListener("click", toggleSun);
}


let planets = [
    { planet: "Júpiter", points: 30 },
    { planet: "Saturno", points: 25 },
    { planet: "Tierra", points: 20 }
];

function showPlanets() {
    const planetList = document.getElementById("planet-list");
    planetList.innerHTML = "";

    planets.forEach(function (item) {
        const card = document.createElement("div");
        card.className = "planet-card";

        const name = document.createElement("p");
        name.textContent = item.planet;

        const points = document.createElement("p");
        points.textContent = `(${item.points} puntos)`;

        card.append(name, points);
        planetList.append(card);
    });
}

function addPlanet(event) {
    event.preventDefault();
    const form = event.target;
    const planet = form.planet.value.trim();
    const points = form.points.value;

    if (!planet || !points) {
        console.log("Faltan datos");
        return;
    }

    planets.push({ planet: planet, points: Number(points) });
    console.log(`Se ha añadido el planeta ${planet}`);

    showPlanets();
    form.reset();
}

function listenOnPlanetForm() {
    const planetForm = document.getElementById("planet-form");
    planetForm.addEventListener("submit", addPlanet);
}



listenOnSunButton();
showPlanets();
listenOnPlanetForm();



// ==========================================================
// JS · EXAMEN TIPO 01 · EJERCICIO 1
// Al pulsar "Cambiar": mensaje en consola + la caja y la sección
// alternan entre blanco y verde (se usa la clase "is-green")
// ==========================================================
let examT1Green = false;

function toggleExamT1() {
    const section = document.getElementById("exam-t1-ej1");
    examT1Green = !examT1Green;
    section.classList.toggle("is-green", examT1Green);

    const color = examT1Green ? "green" : "white";
    console.log(`Se pulsó el botón para cambiar el color del fondo a ${color}`);
}

function listenOnExamT1Button() {
    const button = document.getElementById("exam-t1-button");
    button.addEventListener("click", toggleExamT1);
}


// ==========================================================
// JS · EXAMEN TIPO 02 · EJERCICIO 1
// Al pulsar un botón (Verde, Azul o Rojo): mensaje en consola
// y el círculo cambia al color del botón pulsado
// ==========================================================
function changeExamT2Circle(event) {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    const circle = document.getElementById("exam-t2-circle");
    circle.style.backgroundColor = button.dataset.color;
    console.log(`Se pulsó el botón ${button.textContent}`);
}

function listenOnExamT2Buttons() {
    const buttons = document.getElementById("exam-t2-buttons");
    buttons.addEventListener("click", changeExamT2Circle);
}


// ==========================================================
// JS · EXAMEN TIPO 01 · EJERCICIO 2
// Array de objetos JSON { team, points } + formulario para añadir
// ==========================================================
let teams = [
    { team: "UD Las Palmas", points: 30 },
    { team: "Real Madrid", points: 25 },
    { team: "Barcelona", points: 20 }
];

function showTeams() {
    const teamList = document.getElementById("exam-t1-list");
    teamList.innerHTML = "";

    teams.forEach(function (item) {
        const card = document.createElement("div");
        card.className = "exam-card";

        const name = document.createElement("p");
        name.textContent = item.team;

        const points = document.createElement("p");
        points.textContent = `(${item.points} puntos)`;

        card.append(name, points);
        teamList.append(card);
    });
}

function addTeam(event) {
    event.preventDefault();
    const form = event.target;
    const team = form.team.value.trim();
    const points = form.points.value;

    // Si falta el equipo o los puntos: mensaje en consola y no se añade nada
    if (!team || !points) {
        console.log("Faltan datos");
        return;
    }

    // Éxito: se añade al array, se avisa por consola y se muestra todo el listado
    teams.push({ team: team, points: Number(points) });
    console.log(`Se ha añadido el equipo ${team}`);

    showTeams();
    form.reset();
}

function listenOnTeamForm() {
    const teamForm = document.getElementById("exam-t1-form");
    teamForm.addEventListener("submit", addTeam);
}


// ==========================================================
// JS · EXAMEN TIPO 02 · EJERCICIO 2
// Array de objetos JSON { phrase, likes } con botones + y -
// ==========================================================
let phrases = [
    { phrase: "Más vale pájaro en mano que ciento volando", likes: 1 },
    { phrase: "Más vale prevenir que curar", likes: 2 },
    { phrase: "Es más sabio el diablo por viejo que por sabio", likes: 3 }
];

function showPhrases() {
    const phraseList = document.getElementById("exam-t2-list");
    phraseList.innerHTML = "";

    phrases.forEach(function (item, index) {
        const card = document.createElement("div");
        card.className = "exam-card";

        const phrase = document.createElement("p");
        phrase.textContent = item.phrase;

        const likes = document.createElement("p");
        likes.textContent = `(${item.likes} likes)`;

        const plus = document.createElement("button");
        plus.type = "button";
        plus.className = "exam-button";
        plus.textContent = "+";
        plus.dataset.index = index;
        plus.dataset.action = "plus";

        const minus = document.createElement("button");
        minus.type = "button";
        minus.className = "exam-button";
        minus.textContent = "-";
        minus.dataset.index = index;
        minus.dataset.action = "minus";

        card.append(phrase, likes, plus, " ", minus);
        phraseList.append(card);
    });
}

function changeLikes(event) {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }

    const index = Number(button.dataset.index);

    if (button.dataset.action === "plus") {
        console.log(`Se pulsó el botón + de la frase ${index}`);
        phrases[index].likes++;
    } else {
        console.log(`Se pulsó el botón - de la frase ${index}`);
        // Los likes nunca bajan de 0
        if (phrases[index].likes > 0) {
            phrases[index].likes--;
        }
    }

    showPhrases();
}

function listenOnPhraseList() {
    const phraseList = document.getElementById("exam-t2-list");
    phraseList.addEventListener("click", changeLikes);
}


// ---------- Arranque del examen (Tipo 01 y Tipo 02) ----------
listenOnExamT1Button();
listenOnExamT2Buttons();
showTeams();
listenOnTeamForm();
showPhrases();
listenOnPhraseList();
