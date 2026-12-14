function add2024Item(parent, data, type) {
  const item = document.createElement("div");
  item.className = "item itemsize";
  item.innerHTML = '<div class="item-icon iconsize icon-' + (data.icon || "perspective-dice-six-faces-one") + '"></div><div class="item-text-container text"><div class="item-title"></div><div class="item-desc"></div></div>';
  item.querySelector(".item-title").textContent = data.title || "";
  item.querySelector(".item-desc").textContent = data.subtitle || "";
  item.addEventListener("click", () => {
    const section = parent.closest(".section-container");
    const titleBar = section ? section.querySelector(".section-title") : null;
    const color = titleBar ? getComputedStyle(titleBar).backgroundColor : "#000";
    show2024Modal(data, type, color);
  });
  parent.appendChild(item);
}
function show2024Modal(data, type, color) {
  document.body.classList.add("modal-open");
  const modal = document.getElementById("modal");
  modal.classList.add("modal-visible");
  const container = document.getElementById("modal-container");
  container.style.backgroundColor = color;
  container.style.borderColor = color;
  const backdrop = document.getElementById("modal-backdrop");
  backdrop.style.height = window.innerHeight + "px";
  const title = document.getElementById("modal-title");
  title.replaceChildren();
  const titleText = document.createElement("span");
  titleText.className = "modal-title-text";
  titleText.textContent = data.title || "";
  const tag = document.createElement("span");
  tag.className = "modal-type";
  tag.textContent = type;
  title.append(titleText, tag);
  document.getElementById("modal-subtitle").textContent = data.description || data.subtitle || "";
  const bullets = document.getElementById("modal-bullets");
  bullets.replaceChildren();
  (data.bullets || []).forEach((line) => {
    const p = document.createElement("p");
    p.className = "fontsize";
    p.textContent = line;
    bullets.appendChild(p);
  });
  const reference = document.getElementById("modal-reference");
  reference.replaceChildren();
  if (data.url) {
    const a = document.createElement("a");
    a.href = data.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = data.reference || "Rules reference";
    reference.appendChild(a);
  } else reference.textContent = data.reference || "";
}
function hide2024Modal(event) {
  if (event.target.closest(".modal-dialog")) return;
  document.body.classList.remove("modal-open");
  document.getElementById("modal").classList.remove("modal-visible");
}
function init2024Quickref() {
  const fill = (id, entries, type) => entries.forEach(entry => add2024Item(document.getElementById(id), entry, type));
  fill("basic-movement-2024", window.DND2024_MOVEMENT || [], "Movement");
  fill("basic-actions-2024", window.DND2024_ACTIONS || [], "Action");
  fill("basic-bonus-actions-2024", window.DND2024_BONUS_ACTIONS || [], "Bonus Action");
  fill("basic-reactions-2024", window.DND2024_REACTIONS || [], "Reaction");
  fill("basic-conditions-2024", window.DND2024_CONDITIONS || [], "Condition");
  const environmentGroups = {
    obscured: "basic-environment-obscured-2024",
    light: "basic-environment-light-2024",
    senses: "basic-environment-senses-2024",
    cover: "basic-environment-cover-2024",
    hazards: "basic-environment-hazards-2024"
  };
  Object.entries(environmentGroups).forEach(([group, id]) => {
    const entries = (window.DND2024_ENVIRONMENT || []).filter(entry => entry.group === group);
    if (group === "hazards") {
      const order = ["Malnutrition", "Dehydration", "Burning", "Falling", "Suffocation"];
      entries.sort((a, b) => order.indexOf(a.title) - order.indexOf(b.title));
    }
    fill(id, entries, "Environment");
  });
  document.getElementById("modal").addEventListener("click", hide2024Modal);
  document.addEventListener("keydown", e => { if (e.key === "Escape") { document.body.classList.remove("modal-open"); document.getElementById("modal").classList.remove("modal-visible"); } });
}
window.addEventListener("DOMContentLoaded", init2024Quickref);