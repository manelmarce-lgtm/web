/* Ayudas de movimiento (respetan prefers-reduced-motion) */

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let switching = false;
const move = (el, frames, opts) => { if (el && !calm() && !switching) el.animate(frames, { duration: 240, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards", ...opts }); };
const rise = (el, delay = 0) => move(el, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { delay });

function burst() {
  if (calm()) return;
  const box = document.getElementById("game-stage").getBoundingClientRect();
  for (let i = 0; i < 24; i++) {
    const bit = Object.assign(document.createElement("i"), { className: "spark" });
    bit.style.cssText = `left:${box.x + box.width / 2}px;top:${Math.max(box.y, 0) + 90}px;background:var(${["--blue", "--tomato", "--sun"][i % 3]})`;
    document.body.append(bit);
    const x = (Math.random() - .5) * 360, y = Math.random() * 180 - 60;
    bit.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${x}px, ${y}px) rotate(${x}deg)`, opacity: 0 }],
      { duration: 700, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }).onfinish = () => bit.remove();
  }
}
