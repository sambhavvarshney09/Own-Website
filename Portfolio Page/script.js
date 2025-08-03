// Typing Effect
const text = "Web Developer | Problem Solver";
let index = 0;

function type() {
  document.getElementById("typed-text").textContent = text.slice(0, index++);
  if (index <= text.length) {
    setTimeout(type, 80);
  } else {
    index = 0;
    setTimeout(type, 2000);
  }
}

document.addEventListener("DOMContentLoaded", type);
