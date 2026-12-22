// Foto prima e dopo: la linea segue il dito o il mouse
document.querySelectorAll(".confronto").forEach((box) => {
  const cursore = box.querySelector("input");
  cursore.addEventListener("input", () => {
    box.style.setProperty("--x", cursore.value + "%");
  });
});

// Menu sul telefono
const bottone = document.querySelector(".menu");
const nav = document.querySelector("#nav");

function apriMenu(aperto) {
  nav.classList.toggle("aperto", aperto);
  bottone.setAttribute("aria-expanded", aperto);
}

bottone.addEventListener("click", () => {
  apriMenu(!nav.classList.contains("aperto"));
});
nav.addEventListener("click", () => apriMenu(false));
