/* EJERCICIO 1: Círculo interactivo */

function changeExerciseColor(colorName, hexColor) {
    console.log(`Se pulsó el botón ${colorName}`);
    const circle = document.getElementById("circle-box");
    if (circle) {
        circle.style.backgroundColor = hexColor;
    }
}


/* EJERCICIO 2: Frases y Likes */

let phrasesData = [
    { phrase: "Más vale pájaro en mano que ciento volando", likes: 1 },
    { phrase: "Más vale prevenir que curar", likes: 2 },
    { phrase: "Es más sabio el diablo por viejo que por sabio", likes: 5 }
];

function renderPhrases() {
    const container = document.getElementById("exercise-2-container");
    if (!container) return;

    let html = "";

    for (let i = 0; i < phrasesData.length; i++) {
        html += `
            <article class="phrase-card">
                <p>${phrasesData[i].phrase}</p>
                <span>(${phrasesData[i].likes} likes)</span>
                <div>
                    <button class="phrase-btn" onclick="handleLike(${i}, 1)">+</button>
                    <button class="phrase-btn" onclick="handleLike(${i}, -1)">-</button>
                </div>
            </article>
        `;
    }

    container.innerHTML = html;
}

function handleLike(index, change) {
    if (change > 0) {
        console.log(`Se pulsó el botón + de la frase ${index}`);
        phrasesData[index].likes += 1;
    } else {
        console.log(`Se pulsó el botón - de la frase ${index}`);
        if (phrasesData[index].likes > 0) {
            phrasesData[index].likes -= 1;
        }
    }
    renderPhrases();
}

renderPhrases();
