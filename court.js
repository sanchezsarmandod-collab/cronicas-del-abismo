function badge(n) {
  return `<button class="badge ${page === "Personajes" && g.selected === n.id ? "active" : ""}" data-npc="${esc(n.id)}">${portrait(n)}<span>${esc(n.name)}<small>${esc(n.job)}</small></span></button>`;
}
function courtView() {
  const n = person(g.selected) || g.people[0];
  return `<small>VARETH  /  VÍNCULOS</small><h2>Registro de personajes</h2>
 <div class="roster">${g.people.map(badge).join("")}</div>
 <article class="folio"><div class="profile">${portrait(n)}<div>
 <small>${esc(n.job)} · ${n.age ? esc(n.age) + " años" : "Edad desconocida"}</small>
 <h2>${esc(n.name)}</h2>${n.traits.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
 <p>${near(n) ? esc(n.place) + " · " + routine(n)[2] : "Fuera de tu vista"}</p>
 ${near(n) ? btn("Conversar", "talk") : ""}</div></div>
 <h3>Objetivo</h3>${esc(n.goal)}
 <h3>Relación con Diego</h3><div class="roster">
 ${[
   ["Confianza", n.trust],
   ["Afecto", n.affection],
   ["Respeto", n.respect],
   ["Familiaridad", n.familiarity],
 ]
   .map(
     ([label, v]) =>
       `<div>${label} · ${v}<div class="bar"><i style="width:${Math.max(0, Math.min(100, v))}%;background:#cda86c"></i></div></div>`,
   )
   .join("")}</div>
 <h3>Recuerdos compartidos</h3><div class="memories">${
   n.mem
     .slice()
     .reverse()
     .map((m) => `<div class="entry">${esc(m)}</div>`)
     .join("") || "Ninguno registrado."
 }</div>
 <h3>Familia conocida</h3>${n.family.map(esc).join(", ") || "Sin información"}</article>`;
}
// Siluetas originales en una cuadrícula de 48 unidades.
function inventoryView() {
  const items = p().inventory;
  if (!items[itemIndex]?.qty) itemIndex = items.findIndex((i) => i.qty > 0);
  const i = items[itemIndex];
  if (!i) return "<h2>Inventario vacío</h2>";
  const art = symbol(i);
  return `<small>PERTENENCIAS  /  DIEGO</small><h2>Inventario</h2>
 <article class="folio profile">${art.svg}<div><small>${p().equipment.includes(i.name) ? "EQUIPADO" : "EN LA MOCHILA"} · ×${i.qty}</small><h2>${esc(i.name)}</h2><p>${art.description}</p>${/Poción de curación|Poción de maná|Ración/.test(i.name) ? btn("Usar", "use:" + itemIndex) : ""}</div></article>
 <div class="roster">${items.map((x, j) => (x.qty ? `<button class="badge ${itemIndex === j ? "active" : ""}" data-act="inspect:${j}">${symbol(x).svg}<span>${esc(x.name)}<small>×${x.qty}</small></span></button>` : "")).join("")}</div>`;
}
