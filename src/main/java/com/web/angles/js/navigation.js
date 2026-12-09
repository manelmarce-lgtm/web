/* Menú deslizante y transición entre vistas */

// Menú: copia en negativo recortada sobre la pestaña activa (técnica clip-path de Emil Kowalski)
const menu = document.querySelector("header nav");
const lens = Object.assign(document.createElement("div"), { className: "nav-lens" });
lens.setAttribute("aria-hidden", "true");
menu.classList.add("has-lens");
menu.append(lens);

function syncMenu() {
  const active = menu.querySelector("[aria-current]");
  if (!active) return;
  const box = b => `left:${b.offsetLeft}px;top:${b.offsetTop}px;width:${b.offsetWidth}px;height:${b.offsetHeight}px`;
  lens.innerHTML = [...menu.querySelectorAll("button")]
    .map(b => `<span style="${box(b)}"><span>${b.innerHTML.replace(/ id="[^"]*"/g, "")}</span></span>`).join("");
  const { offsetTop: t, offsetLeft: l, offsetWidth: w, offsetHeight: h } = active;
  lens.style.clipPath = `inset(${t}px ${menu.clientWidth - l - w}px ${menu.clientHeight - t - h}px ${l}px round 99px)`;
  if (!lens.classList.contains("ready")) requestAnimationFrame(() => lens.classList.add("ready"));
}
new ResizeObserver(syncMenu).observe(menu);
document.fonts.ready.then(syncMenu);

const baseStats = updateHeaderAndGameStats;
updateHeaderAndGameStats = () => { baseStats(); syncMenu(); };

// Cambio de vista: el contenido se desplaza en la misma dirección que el menú
const VIEWS = ["home", "learn", "minigames", "progress"];
let wantedView = "home";   // la última pedida, aunque la transición aún no haya pintado
const baseNavigate = navigateTo;
navigateTo = view => {
  const direction = Math.sign(VIEWS.indexOf(view) - VIEWS.indexOf(wantedView));
  wantedView = view;
  const swap = () => { switching = true; baseNavigate(view); switching = false; syncMenu(); };

  if (!direction) return swap();
  if (!document.startViewTransition) {   // navegadores antiguos: fundido simple
    swap();
    document.getElementById(`view-${view}`).animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    return;
  }
  const root = document.documentElement.style;
  root.setProperty("--shift", calm() ? "0px" : `${direction * 24}px`);   // movimiento reducido: solo fundido
  root.setProperty("--from-y", `${-scrollY}px`);
  root.setProperty("--clip-top", `${document.querySelector("header").offsetHeight}px`);
  root.setProperty("--clip-end", getComputedStyle(menu).position === "fixed" ? `${menu.getBoundingClientRect().top}px` : "200vh");
  document.startViewTransition(swap).ready.catch(() => {});   // se omite si hay clics seguidos
};
