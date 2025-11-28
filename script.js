const btn = document.getElementById("colorBtn");

function randomColor() {
  return "#" + Math.floor(Math.random() * 16777215).toString(16);
}

btn.addEventListener("click", () => {
  document.body.style.background = randomColor();
});
