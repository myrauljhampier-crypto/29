// Seleccionamos el audio y el body
const audio = document.querySelector("audio");
const body = document.body;

// Cuando el audio empieza a reproducirse
audio.addEventListener("play", () => {
    body.classList.add("play-music");
});

// Cuando el audio se pausa o termina
audio.addEventListener("pause", () => {
    body.classList.remove("play-music");
});
