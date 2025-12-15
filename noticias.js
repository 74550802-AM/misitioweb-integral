// DROPDOWN
const btnMas = document.getElementById("btn-mas");
const menuMas = document.getElementById("menu-mas");

btnMas.addEventListener("click", e => {
  e.preventDefault();
  menuMas.classList.toggle("show");
});

// TABS
const tabs = document.querySelectorAll(".tab");
const alerts = document.querySelectorAll(".alert");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const type = tab.dataset.tab;

    alerts.forEach(alert => {
      alert.style.display =
        type === "all" || alert.dataset.type === type
          ? "block"
          : "none";
    });
  });
});

// ACORDEÓN
const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header => {
  header.addEventListener("click", () => {
    const body = header.nextElementSibling;
    body.style.display =
      body.style.display === "block" ? "none" : "block";
  });
});
