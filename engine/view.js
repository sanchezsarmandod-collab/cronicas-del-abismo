import { duration } from "./rules.js";
import { fields } from "./character.js";
export const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export function button(label, op, style = "", disabled = false) {
  return `<button type="button" class="${style}" data-do="${esc(op)}" ${disabled ? "disabled" : ""}>${esc(label)}</button>`;
}
export const rose = `<svg viewBox="-150 -150 300 300" aria-hidden="true" fill="none" stroke="#af9662" stroke-width=".65">
<circle r="138"/><circle r="133"/><circle r="107"/><circle r="62"/>
${Array.from({ length: 72 }, (_, i) => `<path transform="rotate(${i * 5})" d="M0 -132v${i % 3 ? 4 : 12}"/>`).join("")}
${Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${45 * i})"><path fill="#142122" d="M-20 0L0 -${i % 2 ? 90 : 128}L20 0Z"/><path fill="#ac915744" d="M0 0L0 -${i % 2 ? 90 : 128}L20 0Z"/></g>`).join("")}<circle r="22" fill="#152528"/></svg>`;
export function atlas(world, selected, current) {
  const ts = world.towns,
    x = (t) => t.x * 7,
    y = (t) => t.y * 6;
  const routes = ts
    .map((t) =>
      t.links
        .filter((j) => j < t.id)
        .map(
          (j) =>
            `<path stroke="${[j, t.id].includes(current) ? "#ffdc8c" : "#a0a692"}" stroke-width="3" stroke-dasharray="7 5" d="M${x(t)} ${y(t)}L${x(ts[j])} ${y(ts[j])}"/>`,
        )
        .join(""),
    )
    .join("");
  const marks = ts
    .map((t) => {
      const fill =
        {
          Sierra: "#ad9884",
          Costa: "#589ba8",
          Vega: "#b69d5a",
          Estepa: "#b77d54",
          Bosque: "#56856a",
        }[t.land] || "#779182";
      return `<g data-do="pick:${t.id}" tabindex="0" role="button" aria-label="${esc(t.name)}" transform="translate(${x(t)},${y(t)})">
 <circle r="35" fill="${fill}" opacity=".22"/><circle r="24" fill="${fill}" stroke="${t.id === selected ? "#ffe4a6" : "#142125"}" stroke-width="5"/>
 <path fill="#172526" d="${t.land === "Sierra" ? "M-17 10L-4 -14 4 1 10-6 18 10Z" : t.land === "Bosque" ? "M0-16L-13 6H-3V14H3V6H13Z" : "M-12 12V-2H-17L0-16 17-2H12V12H4V1H-4V12Z"}"/>
 ${current === t.id ? '<path fill="#ffe3a3" d="M0-23L-10-43H10Z"/>' : ""}
 <text y="47" text-anchor="middle" fill="#fff1c9" font-size="19" stroke="#152327" stroke-width="5" paint-order="stroke">${esc(t.name)}</text></g>`;
    })
    .join("");
  return `<svg class="map" viewBox="-25 -18 750 650" aria-label="Rutas de ${esc(world.name)}">${routes}${marks}</svg>`;
}
export function place(t) {
  return `<small>${esc(t.realm)} · ${esc(t.land)}</small><h2>${esc(t.name)}</h2>
 <p>Clima ${esc(t.climate)} · ${esc(t.faith)}<br>Mercado de ${esc(t.resource)} · ${t.price} monedas</p>`;
}
export const historyView = (w) =>
  `<details><summary>Historia previa · ${w.history.length} años</summary>${w.history.map((v) => "<p>" + esc(v) + "</p>").join("") || "Sin antecedentes simulados."}</details>`;
export function play(c, selected) {
  const { world: w, state: s } = c,
    h = s.hero,
    t = w.towns[selected],
    home = w.towns[s.place];
  return `<div class="row">${button("‹ Menú", "home")} ${button("Exportar JSON", "backup")}<small>${esc(w.name)} · ${esc(w.seed)}</small></div>
 <h2>${esc(h.name)} · ${esc(home.name)}</h2><p>Día ${1 + Math.floor(s.hours / 24)} · ${s.hours % 24} h　 ◆ ${h.hp}/${h.max} PV　 ◈ ${h.gold} monedas</p>
 <div class="split"><div>${atlas(w, selected, s.place)}<p>▼ Tu posición · Selecciona una localidad o una ruta directa.</p>
 <div class="row">${home.links.map((i) => button(w.towns[i].name + " · " + duration(w.towns[i], h) + " h", "pick:" + i)).join("")}</div></div>
 <section>${place(t)}${s.dead ? "Fin de la campaña." : t === home ? `<div class="row">${button("Trabajar · 6 h", "work")}${button("Dormir · 2 ◈", "rest", "", h.gold < 2)}</div><h3>Habitantes</h3>${t.people.map((n, i) => `<p>${button(n.name, "talk:" + i)}<br><small>${esc(n.job)} · Confianza ${n.trust}</small></p>`).join("")}` : home.links.includes(selected) ? button("Viajar · " + duration(t, h) + " h", "go:" + selected, "primary") : "Sin ruta directa desde tu posición."}
 <p>${esc(s.log.at(-1))}</p></section></div>
 <details><summary>Reglas de campaña</summary><p>${esc(w.settings.theme)} · Magia ${esc(w.settings.magic)} · ${esc(w.settings.politics)} · Tecnología ${esc(w.settings.tech)}</p><p>Hostilidad ${esc(w.settings.danger)} · Dificultad ${esc(w.settings.difficulty)} · Muerte ${esc(w.settings.death)} · Ritmo ${esc(w.settings.pace)}</p></details>
 <details><summary>Ficha y pertenencias</summary><div class="grid">${Object.entries(
   fields,
 )
   .map(
     ([k, [label]]) =>
       `<div><small>${label}</small><br>${esc(k === "items" ? h.items.join(", ") : h[k]) || "—"}</div>`,
   )
   .join(
     "",
   )}</div><p>Nacimiento · ${esc(w.towns[h.birth].name)} · Inicio · ${esc(w.towns[h.start].name)}</p></details>
 <details><summary>Diario · ${s.log.length} entradas</summary>${s.log
   .slice()
   .reverse()
   .map((v) => "<p>" + esc(v) + "</p>")
   .join("")}</details>${historyView(w)}`;
}
