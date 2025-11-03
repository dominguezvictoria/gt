const body = document.querySelector("body");
const img = document.querySelector(".seguir");

let seguir = false;

body.addEventListener("mousedown", () => {
  seguir = true;
});

body.addEventListener("mouseup", () => {
  seguir = false;
});

body.addEventListener("mousemove", (evento) => {
  if (seguir) {
    img.style.top = evento.clientY + "px";
    img.style.left = evento.clientX + "px";
  }
});