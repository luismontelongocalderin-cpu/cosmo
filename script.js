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

// ---------- Sun ----------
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

// ---------- Planets ----------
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

// ---------- Start everything ----------
listenOnSunButton();
showPlanets();
listenOnPlanetForm();