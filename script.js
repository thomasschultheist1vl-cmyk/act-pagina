const titulo = document.querySelector("header h1");
const cards = document.querySelectorAll(".card, .bienvenida, .card-evidencia-img, .card-evidencia");

function parpadeoFantasma() {
  titulo.style.opacity = "0.35";
  titulo.style.textShadow = "0 0 25px #3db85a";

  setTimeout(() => {
    titulo.style.opacity = "1";
    titulo.style.textShadow = "0 0 10px #3db85a";
  }, 120);
}

setInterval(parpadeoFantasma, 3000);

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.02)";
    card.style.transition = "0.3s";
    card.style.boxShadow = "0 0 12px rgba(61, 184, 90, 0.25)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
    card.style.boxShadow = "none";
  });
});