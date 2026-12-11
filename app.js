// Plantilla: Manipulación de Estilos y Eventos de Click
(() => {
  const changeColorBtn = document.getElementById("change-color-btn");
  const interactionBox = document.getElementById("interaction-box");

  if (changeColorBtn && interactionBox) {
    changeColorBtn.onclick = function() {
      interactionBox.classList.toggle("active-state");
      console.log("Botón de cambio de color pulsado. Estado alternado.");
    };
  }
})();

// Plantilla: Lista Dinámica JSON
(() => {
  const quotesList = [
    { phrase: "La simplicidad es el alma de la eficiencia.", likes: 5 },
    { phrase: "Haz hoy lo que otros no quieren, haz mañana lo que otros no pueden.", likes: 12 },
    { phrase: "El código limpio siempre parece que fue escrito por alguien que se preocupa.", likes: 8 }
  ];

  // VARIANTE (equipos-futbol): const quotesList = [{ team: "Real Madrid", points: 45 }, { team: "FC Barcelona", points: 42 }];

  function renderDynamicList() {
    const container = document.getElementById('dynamic-list-output');
    if (!container) return;
    container.innerHTML = "";

    quotesList.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="card-content">
          <p>"${item.phrase || item.team}"</p>
          <span class="badge">Likes: <span id="likes-${index}">${item.likes !== undefined ? item.likes : item.points}</span></span>
        </div>
        <div class="card-actions">
          <button class="btn-action" onclick="incrementLikes(${index})"><i class="fa-solid fa-plus"></i></button>
          <button class="btn-action" onclick="decrementLikes(${index})"><i class="fa-solid fa-minus"></i></button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  window.incrementLikes = function(index) {
    console.log(`Pulsado botón + de la frase con índice ${index}`);
    quotesList[index].likes = (quotesList[index].likes || quotesList[index].points) + 1;
    renderDynamicList();
  };

  window.decrementLikes = function(index) {
    console.log(`Pulsado botón - de la frase con índice ${index}`);
    const currentVal = quotesList[index].likes !== undefined ? quotesList[index].likes : quotesList[index].points;
    if (currentVal > 0) {
      if (quotesList[index].likes !== undefined) {
        quotesList[index].likes -= 1;
      } else {
        quotesList[index].points -= 1;
      }
    }
    renderDynamicList();
  };

  window.addNewItem = function() {
    quotesList.push({ phrase: "Nuevo conocimiento adquirido en LND.", likes: 1 });
    renderDynamicList();
  };

  document.addEventListener('DOMContentLoaded', renderDynamicList);
})();
