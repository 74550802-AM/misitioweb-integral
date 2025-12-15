const btnMas = document.getElementById("btn-mas");
const menuMas = document.getElementById("menu-mas");

btnMas.addEventListener("click", function (e) {
  e.preventDefault();
  menuMas.classList.toggle("show");
});


document.addEventListener("click", function (e) {
  if (!btnMas.contains(e.target) && !menuMas.contains(e.target)) {
    menuMas.classList.remove("show");
  }
});
