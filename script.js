const audio = document.getElementById("audio");

document.addEventListener("click", () => {
    audio.play();
}, { once: true });
