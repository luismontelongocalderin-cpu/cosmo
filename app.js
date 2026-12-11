
/* EJERCICIO 1: Círculo que cambia de color */

function listenOnGreenButton() {
    const greenButton = document.getElementById("green-button");
    greenButton.addEventListener("click", changeColorToGreen);
}

function changeColorToGreen() {
    console.log("Se pulsó el botón Verde");
    const planetCircle = document.getElementById("planet-circle");
    planetCircle.style.backgroundColor = "green";
}

function listenOnBlueButton() {
    const blueButton = document.getElementById("blue-button");
    blueButton.addEventListener("click", changeColorToBlue);
}

function changeColorToBlue() {
    console.log("Se pulsó el botón Azul");
    const planetCircle = document.getElementById("planet-circle");
    planetCircle.style.backgroundColor = "blue";
}

function listenOnRedButton() {
    const redButton = document.getElementById("red-button");
    redButton.addEventListener("click", changeColorToRed);
}

function changeColorToRed() {
    console.log("Se pulsó el botón Rojo");
    const planetCircle = document.getElementById("planet-circle");
    planetCircle.style.backgroundColor = "red";
}

listenOnGreenButton();
listenOnBlueButton();
listenOnRedButton();


/* EJERCICIO 1: Caja y sección */

let boxColor = "green";

function listenOnChangeButton() {
    const changeButton = document.getElementById("change-button");
    changeButton.addEventListener("click", changeColors);
}

function changeColors() {
    console.log(`Se pulsó el botón para cambiar el color del fondo a ${boxColor}`);

    const signalBox = document.getElementById("signal-box");
    const signalSection = document.getElementById("signal-capsule");

    if (boxColor == "green") {
        boxColor = "white";
        signalBox.style.backgroundColor = "green";
        signalSection.style.backgroundColor = "white";
        signalSection.style.color = "#0c1222";
        return;
    }

    boxColor = "green";
    signalBox.style.backgroundColor = "white";
    signalSection.style.backgroundColor = "green";
    signalSection.style.color = "#ffffff";
}

listenOnChangeButton();


/* EJERCICIO 1: Tres cajas de colores */

function changeColor(id, color, number) {
    const box = document.getElementById(id);

    console.log("Se hizo clic en la caja " + number);

    if (box.style.backgroundColor === color) {
        box.style.backgroundColor = "gray";
    } else {
        box.style.backgroundColor = color;
    }
}

function connectBox(id, color, number) {
    const box = document.getElementById(id);

    box.addEventListener("click", () => {
        changeColor(id, color, number);
    });
}

connectBox("red-box", "red", 1);
connectBox("blue-box", "blue", 2);
connectBox("green-box", "green", 3);


/* EJERCICIO 2: Frases con likes */

let phrases = [
    { phrase: "Un pequeño paso para el hombre, un gran salto para la humanidad", likes: 1 },
    { phrase: "Somos polvo de estrellas", likes: 2 },
    { phrase: "La Tierra es la cuna de la humanidad, pero no se puede vivir siempre en la cuna", likes: 3 }
];

function showPhrases() {
    const quoteListContainer = document.getElementById("quote-list-container");

    let allPhrases = "";

    for (let i = 0; i < phrases.length; i++) {
        allPhrases += `
            <article class="quote-card">
                <p>${phrases[i].phrase}</p>
                <p>(${phrases[i].likes} likes)</p>
                <button class="quote-btn" onclick="addLikeToPhrase(${i})">+</button>
                <button class="quote-btn" onclick="removeLikeFromPhrase(${i})">-</button>
            </article>
        `;
    }

    quoteListContainer.innerHTML = allPhrases;
}

function addLikeToPhrase(id) {
    console.log(`Se pulsó el botón + de la frase ${id}`);

    phrases[id].likes++;

    showPhrases();
}

function removeLikeFromPhrase(id) {
    console.log(`Se pulsó el botón - de la frase ${id}`);

    if (phrases[id].likes == 0) return;

    phrases[id].likes--;

    showPhrases();
}

showPhrases();


/* EJERCICIO 2: Equipos con puntos */

let teams = [
    { team: "NASA", points: 30 },
    { team: "ESA", points: 25 },
    { team: "JAXA", points: 20 }
];

function listenOnTeamFormSubmit() {
    const teamForm = document.getElementById("team-form");
    teamForm.addEventListener("submit", addTeam);
}

function addTeam(event) {
    event.preventDefault();

    const team = event.target.team.value.trim();
    const points = event.target.points.value.trim();

    if (!team || !points) {
        console.log("Faltan datos.");
        return;
    }

    const newTeam = {
        team: team,
        points: Number(points)
    };

    teams.push(newTeam);

    console.log(`Se ha añadido el equipo ${team}`);

    event.target.reset();

    showTeams();
}

function showTeams() {
    const teamListContainer = document.getElementById("team-list-container");

    let allTeams = "";

    for (let i = 0; i < teams.length; i++) {
        allTeams += `
            <article class="team-card">
                <p>${teams[i].team}</p>
                <p>(${teams[i].points} puntos)</p>
            </article>
        `;
    }

    teamListContainer.innerHTML = allTeams;
}

showTeams();
listenOnTeamFormSubmit();


/* EJERCICIO 2: Películas */

let movies = [
    { title: "Apolo 13", year: 1995 },
    { title: "Gravity", year: 2013 },
    { title: "Interstellar", year: 2014 },
    { title: "Marte", year: 2015 }
];

function showMovies() {
    const container = document.getElementById("movie-list-container");

    let allMovies = "";

    for (let i = 0; i < movies.length; i++) {
        allMovies += `
            <article class="movie-card">
                <p>${movies[i].title}</p>
                <p>(${movies[i].year})</p>
                <button class="movie-btn" onclick="deleteMovie(${i})">Eliminar</button>
                <button class="movie-btn" onclick="showInfoInConsole(${i})">Mostrar Info en Consola</button>
            </article>
        `;
    }

    if (movies.length === 0) {
        allMovies = "<p>No hay películas en el listado</p>";
    }

    container.innerHTML = allMovies;
}

function deleteMovie(index) {
    console.log(`Se eliminó ${movies[index].title} (índice ${index})`);

    movies.splice(index, 1);

    showMovies();
}

function showInfoInConsole(index) {
    console.log(`La película se llama ${movies[index].title} y es del año ${movies[index].year}`);
}

showMovies();
