/* ===== Galería ===== */

const photos = [
    {
        src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564",
        title: "Nebulosa espacial"
    },
    {
        src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
        title: "La Tierra desde el espacio"
    },
    {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
        title: "Paisaje espacial"
    },
    {
        src: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa",
        title: "Nuestro planeta"
    }
];

let currentPhoto = 0;

function changePhoto(step) {
    currentPhoto += step;

    if (currentPhoto >= photos.length) {
        currentPhoto = 0;
    }

    if (currentPhoto < 0) {
        currentPhoto = photos.length - 1;
    }

    document.getElementById("gallery-image").src = photos[currentPhoto].src;
    document.getElementById("photo-title").textContent = photos[currentPhoto].title;
    document.getElementById("photo-counter").textContent =
        (currentPhoto + 1) + " / " + photos.length;
}