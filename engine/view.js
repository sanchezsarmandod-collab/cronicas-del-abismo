import { demand, road, district, position, weather, price } from "./lands.js";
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
function localMap(w, t, s) {
  const d = district(w, t),
    n = d.names.length;
  const at = (i) => position(i, s.hours, n);
  const selected = s.building ?? -1;
  const roof = [
    "#954f38",
    "#397071",
    "#875939",
    "#6c5569",
    "#ad7642",
    "#435361",
  ];
  const locations = d.names
    .map((name, i) => {
      const x = 95 + (i % 3) * 182,
        y = 86 + Math.floor(i / 3) * 196;
      return `<g transform="translate(${x} ${y})" role="button" tabindex="0" data-do="enter:${i}" aria-label="${esc(name)}">
 <ellipse rx="68" ry="43" fill="#22312b" opacity=".38"/>
 <path d="M-48 -22H48V29H-48Z" fill="#dfbc83" stroke="#443831" stroke-width="3"/>
 <path d="M-56 -18L-35 -55H35L56 -18Z" fill="${roof[i]}" stroke="${selected === i ? "#fff9a6" : "#472e21"}" stroke-width="4"/>
 <path d="M-45 -32H45M-39 -45H39" stroke="#ffeabe" opacity=".45"/>
 <path d="M-9 29V8Q0 -7 9 8V29M-34 1h12v14h-12ZM22 1h12v14H22Z" fill="#352924"/>
 <text text-anchor="middle" y="52" font-size="15" fill="#ffedc5" stroke="#242921" stroke-width="5" paint-order="stroke">${esc(name)}</text></g>`;
    })
    .join("");
  const dots = t.people
    .map((p, i) => {
      const j = at(i);
      return `<circle cx="${j === -1 ? 195 + 40 * i : 69 + (j % 3) * 182 + 17 * i}" cy="${j === -1 ? 184 : 63 + Math.floor(j / 3) * 196}" r="7" fill="#ffe6a3" stroke="#332512" stroke-width="2" pointer-events="none"><title>${esc(p.name)}</title></circle>`;
    })
    .join("");
  return `<h3>${d.city ? "Ciudad" : "Villa"} de ${esc(t.name)}</h3>
 <svg class="map" viewBox="0 0 560 380" aria-label="Plano local">
 <rect width="560" height="380" fill="#576345"/>
 ${Array.from({ length: 65 }, (_, i) => `<circle cx="${(i * 107 + t.id * 17) % 560}" cy="${(i * 59) % 380}" r="${7 + (i % 8)}" fill="#283f36" opacity=".6"/>`).join("")}
 <path d="M0 182Q135 195 280 182T560 182M96 60V304M278 60V304M460 60V304" fill="none" stroke="#c4a271" stroke-width="21"/>
 ${locations}${dots}
 <g data-do="trail" role="button" tabindex="0" aria-label="${esc(d.name)}">
 <path d="M0 333Q90 353 180 332T360 335T560 330V380H0Z" fill="${["Mar", "Lago"].includes(d.kind) ? "#285c72" : "#273d37"}"/>
 <text x="280" y="365" fill="#ffe5a7" font-size="18" text-anchor="middle">↗ ${esc(d.name)} · ${d.hours} h</text></g></svg>
 <small>● Habitantes · Toca un edificio para entrar (+1 h)</small>
 <div class="row">${button("Calle", "enter:-1")}${d.names.map((name, i) => button(name, "enter:" + i, i === selected ? "primary" : "")).join("")}</div>
 <h3>${esc(d.names[selected] || "Calle principal")}</h3>
 ${
   t.people
     .filter((_, i) => at(i) === selected)
     .map((p) => esc(p.name))
     .join(" · ") || "No hay nadie aquí."
 }`;
}
function journeyPanel(c, t) {
  const { world: w, state: s } = c,
    h = s.hero,
    home = w.towns[s.place],
    d = district(w, home);
  if (s.dead) return "Fin de la campaña.";
  if (s.event)
    return `<small>ENCUENTRO · DECISIÓN OPCIONAL</small><h2>En tu camino</h2><p>${esc(s.event.text)}</p><div class="row">${button("Ayudar · " + s.event.duration + " h · +" + s.event.reward + " ◈", "help", "primary")}${button("Seguir de largo", "pass")}</div>`;
  if (s.trip) {
    const j = s.trip;
    return `<small>EN CAMINO</small><h2>${esc(j.name)}</h2><progress max="${j.hours}" value="${j.done}"></progress><p>${j.done} de ${j.hours} h · Destino: ${esc(j.to === s.place && !s.wild ? d.name : w.towns[j.to].name)}</p>${button("Continuar · " + (j.hours - j.done) + " h", "march", "primary")}`;
  }
  if (s.wild)
    return `<h2>${esc(d.name)}</h2><p>Busca ${d.loot} en los alrededores.</p><div class="row">${button("Explorar · 2 h", "explore")}${button("Regresar · " + d.hours + " h", "trail")}</div>`;
  if (home !== t) {
    const route = road(w, home, t, h);
    return (
      place({ ...t, price: price(t, s) }) +
      "<p>Paraje cercano · " +
      esc(district(w, t).name) +
      "</p>" +
      (home.links.includes(t.id)
        ? `<p>${esc(route.name)}</p>${button("Viajar · " + route.hours + " h", "go:" + t.id, "primary")}`
        : "Sin ruta directa.") +
      button("Volver", "pick:" + s.place)
    );
  }
  const dest = demand(w, s);
  const cargo = s.cargo;
  const request = cargo
    ? `<h3>Envío a ${esc(w.towns[cargo.to].name)}</h3>
 <p>${esc(w.towns[cargo.from].resource)} · ${cargo.due >= s.hours ? cargo.due - s.hours + " h restantes · " + cargo.pay : "Fuera de plazo · 2"} ◈</p>
 ${cargo.to === home.id ? button("Entregar", "deliver", "primary") : button("Dejar el envío", "cancel")}`
    : dest
      ? `<h3>Pedido de ${esc(dest.name)}</h3><p>Han subido los precios. Necesitan ${esc(home.resource)} en 24 h.</p>${button("Aceptar envío · " + (price(dest, s) + 4) + " ◈", "load")}`
      : "";
  return (
    place({ ...home, price: price(home, s) }) +
    `<div class="row">${button("Trabajar · 6 h", "work")}${button("Dormir · 2 ◈", "rest", "", h.gold < 2)}${button("Esperar · 2 h", "wait")}</div>
 <h3>Habitantes</h3>${home.people.map((p, i) => `<p>${button(p.name, "talk:" + i)}<br><small>${esc(p.job)} · Confianza ${p.trust} · ${esc(d.names[position(i, s.hours, d.names.length)] || "Calle")}</small></p>`).join("")}
 ${request}<h3>Alrededores</h3>${button(d.name + " · " + d.hours + " h", "trail", "primary")}`
  );
}

export function play(c, selected) {
  const { world: w, state: s } = c,
    h = s.hero,
    t = w.towns[selected],
    home = w.towns[s.place];
  return `<div class="row">${button("‹ Menú", "home")} ${button("Exportar JSON", "backup")}<small>${esc(w.name)} · ${esc(w.seed)}</small></div>
 <h2>${esc(h.name)} · ${esc(home.name)}</h2><p>Día ${1 + Math.floor(s.hours / 24)} · ${s.hours % 24} h　 ◆ ${h.hp}/${h.max} PV　 ◈ ${h.gold} monedas</p>
 <small>${esc(weather(w, home, s.hours))} · ${esc(s.trip?.name || (s.wild ? district(w, home).name : home.land))}</small>
 <div class="split"><div>
 ${!s.wild && !s.trip && !s.event && !s.dead && t === home ? localMap(w, home, s) : atlas(w, selected, s.place)}
 </div><section>${journeyPanel(c, t)}${s.event ? "" : "<p>" + esc(s.log.at(-1)) + "</p>"}</section></div>
 ${
   s.trip || s.wild || s.event || s.dead
     ? ""
     : `<h3>Rutas desde ${esc(home.name)}</h3>
 <div class="row">${home.links
   .map((i) => {
     const r = road(w, home, w.towns[i], h);
     return button(
       w.towns[i].name + " · " + r.name + " · " + r.hours + " h",
       "pick:" + i,
     );
   })
   .join("")}</div>
 ${t === home ? atlas(w, selected, s.place) : ""}`
 }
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
