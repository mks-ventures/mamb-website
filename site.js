document.getElementById("year").textContent = new Date().getFullYear();

const list = document.getElementById("publishers");
const controls = document.querySelector(".partner-actions");
const previous = controls.querySelector(".previous");
const next = controls.querySelector(".next");
const toggle = controls.querySelector(".toggle");
const statusText = document.querySelector(".partners [role=status]");
const publishers = Array.from(list.children);

// Without these controls, the static page already shows the complete list.
function showGrid(expanded) {
  list.classList.toggle("carousel", !expanded);
  list.tabIndex = expanded ? -1 : 0;
  previous.hidden = next.hidden = expanded;
  toggle.setAttribute("aria-expanded", String(expanded));
  toggle.textContent = expanded ? "Show fewer" : "View all";
  statusText.textContent = expanded ? "All " + publishers.length + " partners shown" : "";
}

function move(direction) {
  const visible = Number(getComputedStyle(list).getPropertyValue("--count"));
  const step = publishers[1].offsetLeft - publishers[0].offsetLeft;
  const last = publishers.length - visible;
  const start = Math.round(list.scrollLeft / step);
  const target = direction > 0
    ? (start >= last ? 0 : Math.min(start + visible, last))
    : (start <= 0 ? last : Math.max(start - visible, 0));

  list.scrollTo({ left: target * step });
  statusText.textContent = publishers.slice(target, target + visible)
    .map(item => item.querySelector("img").alt).join(", ");
}

previous.addEventListener("click", () => move(-1));
next.addEventListener("click", () => move(1));
toggle.addEventListener("click", () => showGrid(list.classList.contains("carousel")));
list.addEventListener("keydown", event => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  move(event.key === "ArrowRight" ? 1 : -1);
});

showGrid(false);
controls.hidden = false;
