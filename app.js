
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

    if (box) {
        box.addEventListener("click", () => {
            changeColor(id, color, number);
        });
    }
}

connectBox("red-box", "red", 1);
connectBox("blue-box", "blue", 2);
connectBox("green-box", "green", 3);


/* EJERCICIO 2: Películas */

let movies = [
    { title: "Parque Jurásico", year: 1993 },
    { title: "Titanic", year: 1997 },
    { title: "Gladiator", year: 2000 }
];

function showMovies() {
    const container = document.getElementById("movie-list-container");
    if (!container) return;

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
    console.log(`La película ${movies[index].title} se borró en el índice ${index}`);

    movies.splice(index, 1);

    showMovies();
}

function showInfoInConsole(index) {
    console.log(`La película se llama ${movies[index].title} y es del año ${movies[index].year}`);
}

showMovies();
