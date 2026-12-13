import { identity, region } from "./life.js";
import { rooms, shop, penalty } from "./rpg.js";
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
    `<div class="row">${button("Trabajar · 6 h", "work")}${sleepButton(s)}${button("Esperar · 2 h", "wait")}</div>
 ${interior(w, home, s, d)}
 <h3>Habitantes</h3>${home.people.map((p, i) => resident(w, s, home, p, i, d)).join("")}
 ${request}<h3>Alrededores</h3>${button(d.name + " · " + d.hours + " h", "trail", "primary")}`
  );
}

function resident(w, s, t, n, i, d) {
  const a = identity(w, n);
  const kin = t.people.find((p) => p.id === n.kin || p.kin === n.id);
  return `<div class="resident"><svg width="58" height="74" viewBox="0 0 58 74" aria-hidden="true">
 <rect width="58" height="74" rx="28" fill="#303638"/><circle cx="29" cy="31" r="26" fill="none" stroke="#c7a767"/>
 <path fill="${a.coat}" d="M0 74Q4 49 29 48Q54 49 58 74Z"/>
 <path fill="${a.skin}" d="M12 23Q29 2 46 23L42 44L29 54L16 44Z"/>
 <path fill="${a.hair}" d="M10 37Q4 7 30 9Q49 8 48 36L36 19L15 29Z"/>
 <path stroke="#362326" stroke-width="3" d="M18 32h6M34 32h6M25 43h8"/>
 <path fill="#ceb070" d="M29 55l5 6-5 6-5-6Z"/></svg>
 <div>${button(n.name, "talk:" + i)}<br><small>${esc(n.job)} · ${a.age} años · ${a.trait} · Confianza ${n.trust}<br>${esc(d.names[position(i, s.hours, d.names.length)] || "Calle")}</small></div></div>
 <details><summary>Vínculos y memoria</summary>
 <p>Familia · ${esc(kin?.name || "Sin datos")}</p>
 ${t.people
   .filter((p) => p !== n)
   .map((p) => `<p>${esc(p.name)} · Afinidad ${esc(n.bonds?.[p.id] ?? 0)}</p>`)
   .join("")}
 <p>${esc(n.mem.at(-1) || "Sin recuerdos registrados.")}</p>
 ${button("Compartir pan", "gift:" + i, "", !s.hero.items.includes("Pan"))}</details>`;
}
function sleepButton(s) {
  const own = s.homes?.includes(s.place);
  return button(
    own ? "Dormir en casa" : "Dormir · 2 ◈",
    "rest",
    "",
    !own && s.hero.gold < 2,
  );
}
function interior(w, t, s, d) {
  const b = s.building,
    h = s.hero,
    r = s.room || 0;
  if (!rooms[b]) return "";
  const occupants = t.people.filter(
    (_, i) =>
      position(i, s.hours, d.names.length) === b && (i + s.hours) % 2 === r,
  );
  const menu = [
    [button("Comer · 2 ◈", "meal", "", h.gold < 2), sleepButton(s)],
    [
      shop(t, s)
        .map(([name, cost], i) =>
          button(name + " · " + cost + " ◈", "buy:" + i, "", h.gold < cost),
        )
        .join(""),
      h.items
        .map((name, i) => button("Vender " + name + " · 1 ◈", "sell:" + i))
        .join("") || "Sin productos",
    ],
    [
      "<p>El desafío puede causar la muerte.</p>" +
        button("Desafiar al autómata", "challenge") +
        button("Lavanda → Bálsamo", "craft", "", !h.items.includes("lavanda")),
      w.settings.magic === "Nula"
        ? "Mundo sin magia"
        : h.learned
          ? "Chispa aprendida"
          : button("Aprender Chispa · 6 ◈", "learn", "", h.gold < 6),
    ],
  ];
  const actions = [
    menu[0],
    menu[1],
    [
      "Hogar de " + esc(t.people[0].name),
      s.homes?.includes(t.id)
        ? sleepButton(s)
        : button("Comprar vivienda · 25 ◈", "house", "", h.gold < 25),
    ],
    menu[2],
    [button("Estudiar · 3 h", "read"), historyView(w)],
    [
      button("Sanar · 3 ◈", "heal", "", h.gold < 3),
      button("Esperar · 2 h", "wait"),
    ],
  ];
  return `<article class="rooms"><small>RESPONSABLE · ${esc(t.people[b % t.people.length].name)}</small><h3>${esc(d.names[b])}</h3>
 <div class="row">${rooms[b].map((name, j) => button(name, "room:" + j, j === r ? "primary" : "")).join("")}</div>
 <p>${occupants.map((n) => esc(n.name)).join(" · ") || "Sin residentes en esta sala"}</p><div class="row">${actions[b][r]}${b === 1 && r === 1 ? (s.stalls?.includes(t.id) ? "Puesto propio · 0 a 4 monedas diarias" : button("Abrir puesto · 35 ◈", "stall", "", h.gold < 35)) : ""}</div></article>`;
}
function pack(h) {
  return `<details><summary>Inventario · ${h.items.length} objetos</summary>${
    h.items
      .map((item, i) => {
        const effect =
          item === "Pan"
            ? "−45 hambre"
            : item === "Bálsamo"
              ? "+8 PV"
              : item === "Capa"
                ? h.cloak
                  ? "Quitar capa"
                  : "Equipar · +2 defensa"
                : "";
        return (
          "<p>" +
          esc(item) +
          " " +
          (effect
            ? button(
                effect,
                "use:" + i,
                "",
                (item === "Pan" && !h.hunger) ||
                  (item === "Bálsamo" && h.hp === h.max),
              )
            : "") +
          "</p>"
        );
      })
      .join("") || "Mochila vacía"
  }</details>`;
}
function battlefield(s) {
  const f = s.battle,
    h = s.hero;
  return `<section><small>TALLER · TURNO ${f.turn + 1}</small><h2>Autómata · ${f.hp} PV</h2>
 <div class="arena">${[0, 1, 2, 3].map((i) => "<span>" + (i === 0 ? "Tú" : i === f.range ? "◆" : "·") + "</span>").join("")}</div>
 <p>Distancia · ${f.range} casillas. Necesitas estar junto al rival para golpear.</p>
 <p>${esc(s.log.at(-1))}</p><div class="row">
 ${button("Acercarse", "step", "", f.range === 1)}${button("Golpear", "strike", "", f.range > 1)}${button("Protegerse", "guard")}
 ${h.learned ? button("Chispa · 3 PM", "spark", "", h.mana < 3) : ""}${button("Retirarse", "leave")}</div></section>`;
}

export function play(c, selected) {
  const { world: w, state: s } = c,
    h = s.hero,
    t = w.towns[selected],
    home = w.towns[s.place];
  const status = region(s, home);
  const head = `<div class="row">${button("‹ Menú", "home")} ${button("Exportar JSON", "backup")}<small>${esc(w.name)} · ${esc(w.seed)}</small></div>
 <h2>${esc(h.name)} · ${esc(home.name)}</h2><p>Día ${1 + Math.floor(s.hours / 24)} · ${s.hours % 24} h　 ◆ ${h.hp}/${h.max} PV　 ◈ ${h.gold} monedas</p>
 <small>${esc(weather(w, home, s.hours))} · ${esc(s.trip?.name || (s.wild ? district(w, home).name : home.land))}</small>
 <p>Nivel ${h.level} · ${h.xp}/${30 * h.level} EXP · Hambre ${h.hunger}% · Fatiga ${h.fatigue}% ${h.learned ? " · " + h.mana + "/12 PM" : ""} ${penalty(h) ? " · −" + penalty(h) + " a las tiradas de ataque y viaje" : ""}</p>`;
  if (s.battle) return head + battlefield(s);
  return (
    head +
    `
 ${!s.event && !s.dead ? pack(h) : ""}
 ${!s.trip && !s.dead && !s.event ? `<form id="intent"><label>Acción local<input name="action" maxlength="140" required placeholder="${s.wild ? "Explorar, regresar…" : "Entrar en el mercado, trabajar, hablar con…"}"></label><div class="row"><button>Actuar</button><small id="hint" role="status">Órdenes breves en español · sin IA</small></div></form>` : ""}
 <details><summary>Noticias · Riesgo local ${status.risk}/4 · Patrullas ${status.patrol} días</summary>${s.news?.map((text) => "<p>" + esc(text) + "</p>").join("") || "Sin novedades regionales."}</details>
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
   .join("")}</details>${historyView(w)}`
  );
}
