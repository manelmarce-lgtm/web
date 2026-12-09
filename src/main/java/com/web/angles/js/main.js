/* Arranque al cargar la página */

document.addEventListener("DOMContentLoaded", initApp);
document.addEventListener("DOMContentLoaded", () => document.querySelectorAll("#view-home .hero > *").forEach((el, i) => rise(el, i * 80)));
