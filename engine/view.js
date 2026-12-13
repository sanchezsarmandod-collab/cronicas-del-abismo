import {
  axes,
  stock,
  attending,
  locationOf,
  topics,
  nearby,
  vendor,
} from "./neighbors.js";
import { face, icon, panorama, replies } from "./scene.js";
import { identity, region } from "./life.js";
import { rooms, shop, penalty } from "./rpg.js";
import { demand, road, district, weather, price } from "./lands.js";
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
  const at = (i) => locationOf(w, s, t, i).building;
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
    `${request}<h3>Alrededores</h3>${button(d.name + " · " + d.hours + " h", "trail", "primary")}`
  );
}

function resident(w, s, t, n, i, d) {
  const a = identity(w, n);
  const spot = locationOf(w, s, t, i);
  const kin = t.people.find((p) => p.id === n.kin || p.kin === n.id);
  return `<div class="resident">${face(w, n)} <div>${button(nearby(w, s, t, i) ? "Hablar con " + n.name : "Buscar a " + n.name + " · 1 h", "talk:" + i)}<br><small>${esc(n.job)} · ${a.age} años · ${a.trait} · Confianza ${n.trust}<br>${esc(d.names[spot.building] || "Calle")} · ${esc(rooms[spot.building]?.[spot.room] || "Plaza")}<br>${esc(spot.task)}</small></div></div>
 <details><summary>Vínculos y memoria</summary>
 <p>${axes.map((k) => k + " " + (n.social?.[k] ?? 0)).join(" · ")}</p><p>Familia · ${esc(kin?.name || "Sin datos")}</p>
 ${t.people
   .filter((p) => p !== n)
   .map((p) => `<p>${esc(p.name)} · Afinidad ${esc(n.bonds?.[p.id] ?? 0)}</p>`)
   .join("")}
 <p>${esc(n.mem.at(-1) || "Sin recuerdos registrados.")}</p>
 ${button("Compartir pan", "gift:" + i, "", !nearby(w, s, t, i) || !s.hero.items.includes("Pan"))}</details>`;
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
      locationOf(w, s, t, i).building === b &&
      locationOf(w, s, t, i).room === r,
  );
  const menu = [
    [button("Comer · 2 ◈", "meal", "", h.gold < 2), sleepButton(s)],
    [
      shop(t, s)
        .map(([name, cost], i) =>
          button(
            name + " ×" + stock(s, t)[i] + " · " + cost + " ◈",
            "buy:" + i,
            "",
            h.gold < cost || !stock(s, t)[i],
          ),
        )
        .join(""),
      h.items
        .map((name, i) => button("Vender " + name + " · 1 ◈", "sell:" + i))
        .join("") || "Sin productos",
    ],
    [
      "<p>El desafío puede causar la muerte.</p>" +
        button("Desafiar al autómata", "challenge") +
        (h.items.includes("Capa")
          ? button(
              "Reparar capa · 2 ◈",
              "mend",
              "",
              h.integrity === 6 || h.gold < 2,
            ) +
            button(
              "Reforzar capa · 8 ◈",
              "reinforce",
              "",
              h.reinforced || h.gold < 8,
            )
          : "") +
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
  if (b === 1 && !attending(w, s, t)) {
    const closed =
      "<p>Mercado cerrado. Atención de 8 a 12 h y de 14 a 18 h.</p>" +
      button("Esperar 2 h", "wait");
    actions[1] = [closed, closed];
  }
  return `<article class="rooms"><small>RESPONSABLE · ${esc(t.people[b === 1 ? vendor(t) : b % t.people.length].name)}</small><h3>${esc(d.names[b])}</h3>
 <div class="row">${rooms[b].map((name, j) => button(name, "room:" + j, j === r ? "primary" : "")).join("")}</div>
 <p>${occupants.map((n) => (nearby(w, s, t, t.people.indexOf(n)) ? button("Hablar con " + n.name, "talk:" + t.people.indexOf(n)) : esc(n.name) + " · Duerme")).join(" · ") || "Sin residentes en esta sala"}</p><div class="row">${actions[b][r]}${b === 1 && r === 1 && attending(w, s, t) ? (s.stalls?.includes(t.id) ? "Puesto propio · 0 a 4 monedas diarias" : button("Abrir puesto · 35 ◈", "stall", "", h.gold < 35)) : ""}</div></article>`;
}
function pack(h) {
  return `<h2>Inventario · ${h.items.length} objetos</h2><div class="bag">${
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
                  : h.integrity
                    ? "Equipar · +" + (h.reinforced ? 3 : 2) + " defensa"
                    : "Reparar en el taller"
                : "";
        return (
          "<p>" +
          icon(item) +
          esc(item) +
          (item === "Capa"
            ? " · " +
              (h.reinforced ? "Reforzada" : "Común") +
              " · " +
              h.integrity +
              "/6"
            : "") +
          " " +
          (effect
            ? button(
                effect,
                "use:" + i,
                "",
                (item === "Pan" && !h.hunger) ||
                  (item === "Capa" && !h.integrity) ||
                  (item === "Bálsamo" && h.hp === h.max && !h.wound),
              )
            : "") +
          "</p>"
        );
      })
      .join("") || "Mochila vacía"
  }</div>`;
}
function battlefield(s) {
  const f = s.battle,
    h = s.hero;
  return `<section><small>TALLER · TURNO ${f.turn + 1}</small><h2>Autómata · ${f.hp} PV</h2>
 <div class="arena">${[0, 1, 2, 3].map((i) => "<span>" + (i === 0 ? "Tú" : i === f.range ? "◆" : "·") + "</span>").join("")}</div>
 <small>${h.learned ? h.mana + " PM · " + (h.practice >= 3 ? "Barrera aprendida" : h.practice + "/3 usos de Chispa") : ""} ${h.companion ? " · " + esc(h.companion) + " apoya en rondas pares" : ""} ${h.wound ? " · Herida −2" : ""}${f.ward ? " · Barrera " + f.ward : ""}</small>
 <p>Distancia · ${f.range} casillas. Necesitas estar junto al rival para golpear.</p>
 <p>${esc(s.log.at(-1))}</p><div class="row">
 ${button("Acercarse", "step", "", f.range === 1)}${button("Golpear", "strike", "", f.range > 1)}${button("Protegerse", "guard")}
 ${h.learned ? button("Chispa · 3 PM", "spark", "", h.mana < 3) : ""}${button("Tomar distancia", "cover", "", f.range === 3)}${h.learned && h.practice >= 3 ? button("Barrera · 4 PM", "ward", "", h.mana < 4) : ""}${h.companion ? button("Pedir ayuda · +6 PV", "aid", "", f.assisted || h.hp === h.max) : ""}${button("Retirarse", "leave")}</div></section>`;
}

const tabs = [
  "Aventura",
  "Lugar",
  "Mapa",
  "Gente",
  "Mochila",
  "Personaje",
  "Diario",
];
function scene(c, home) {
  const { world: w, state: s } = c;
  const n = home.people[s.speaker];
  const special = s.event || s.trip || s.wild || s.dead;
  const line = s.log.at(-1);
  const dialogue = n && line.startsWith(n.name + " — ");
  const who = dialogue ? n : s.hero;
  const quote = dialogue ? line.slice(n.name.length + 3) : line;
  return `<div class="scene">
 <div class="horizon">${panorama(w, home, s)}
 <div><small>${esc(home.realm)} · ${esc(weather(w, home, s.hours))}</small><h2>${esc(s.trip?.name || (s.wild ? district(w, home).name : home.name))}</h2></div></div>
 <div class="story" aria-live="polite">
 ${
   special
     ? journeyPanel(c, home) + (s.event ? "" : "<p>" + esc(line) + "</p>")
     : `
 <div class="conversation">${face(w, who)}<div><small>${esc(who.job || "Viajero")}</small><h2>${esc(who.name)}</h2>
 <p>${dialogue ? "«" + esc(quote) + "»" : esc(quote)}</p></div></div>
 <div class="choices">${
   s.chat
     ? topics
         .map((label, i) =>
           s.chat.used?.includes(i)
             ? ""
             : button(
                 i === 2 ? "Compartir pan" : label,
                 "respond:" + i,
                 "",
                 i === 2 && !s.hero.items.includes("Pan"),
               ),
         )
         .join("")
     : s.opening
       ? replies.map((label, i) => button(label, "reply:" + i)).join("")
       : button("Trabajar · 6 h", "work") +
         sleepButton(s) +
         button("Esperar · 2 h", "wait") +
         button("Explorar el lugar", "tab:1") +
         (home.people.some((_, i) => nearby(w, s, home, i))
           ? button(
               "Hablar con " +
                 home.people
                   .find((_, i) => nearby(w, s, home, i))
                   .name.split(" ")[0],
               "talk:" + home.people.findIndex((_, i) => nearby(w, s, home, i)),
             )
           : button("Conversar", "tab:3"))
 }</div>`
 }
 </div>
 ${!s.trip && !s.dead && !s.event ? `<form id="intent"><input name="action" aria-label="Acción o respuesta" maxlength="140" required placeholder="${s.chat ? "Pregunta cómo está o pide un favor…" : s.opening ? "Responde o escribe una acción…" : s.wild ? "Explorar, regresar…" : "Ej. Entrar en el mercado…"}"><button class="primary">Actuar</button><small id="hint" role="status"></small></form>` : ""}
 </div>`;
}
export function play(c, selected, tab = 0) {
  const { world: w, state: s } = c,
    h = s.hero,
    home = w.towns[s.place],
    t = w.towns[selected],
    d = district(w, home),
    status = region(s, home);
  const busy = s.dead || s.event || s.trip || s.wild || s.battle;
  const stats = `<p>Nivel ${h.level} · ${h.xp}/${30 * h.level} EXP · Hambre ${h.hunger}% · Fatiga ${h.fatigue}% ${h.learned ? " · " + h.mana + "/12 PM" : ""} ${penalty(h) ? " · −" + penalty(h) + " a las tiradas de ataque y viaje" : ""}</p>`;
  const sheet = `<h2>${esc(h.name)}</h2>${stats}
 ${h.wound ? "<p>Herida · Descansa, usa un bálsamo o visita el santuario para recuperarte.</p>" : ""}
 ${h.learned ? "<p>Chispa · " + (h.practice >= 3 ? "Barrera disponible" : h.practice + "/3 usos para aprender Barrera") + "</p>" : ""}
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
<p>Semilla · ${esc(w.seed)}</p>`;
  const journal = `<h2>Diario</h2>
 <details><summary>Noticias · Riesgo local ${status.risk}/4 · Patrullas ${status.patrol} días</summary>${s.news?.map((text) => "<p>" + esc(text) + "</p>").join("") || "Sin novedades regionales."}</details>
 ${historyView(w)}${s.log
   .slice()
   .reverse()
   .map((v) => '<p class="record">' + esc(v) + "</p>")
   .join("")}`;
  let content;
  if (tab === 6) content = journal;
  else if (tab === 5) content = sheet;
  else if (tab === 4) content = pack(h);
  else if (s.battle) content = battlefield(s);
  else if (tab === 1 && !busy)
    content = `<div class="local"><div>${localMap(w, home, s)}</div><div>${interior(w, home, s, d) || place({ ...home, price: price(home, s) })}<p role="status">${esc(s.log.at(-1))}</p>${button(d.name + " · " + d.hours + " h", "trail")}</div></div>`;
  else if (tab === 2)
    content = `<div class="local"><div>${atlas(w, selected, s.place)}</div><div>${busy ? "<p>Vuelve a Aventura para continuar.</p>" : journeyPanel(c, t) + `<h3>Caminos desde ${esc(home.name)}</h3><div class="choices">${home.links.map((i) => button(w.towns[i].name + " · " + road(w, home, w.towns[i], h).hours + " h", "pick:" + i)).join("")}</div>`}</div></div>`;
  else if (tab === 3 && !busy)
    content = `<h2>Habitantes de ${esc(home.name)}</h2><div class="roster">${home.people.map((p, i) => "<article>" + resident(w, s, home, p, i, d) + "</article>").join("")}</div>`;
  else content = scene(c, home);
  return `<div class="game"><div class="hud">${button("‹ Menú", "home")}<b>${esc(h.name)}</b><span>PV ${h.hp}/${h.max}${h.wound ? " · Herida" : ""}</span><span>◈ ${h.gold}</span><span>Día ${1 + Math.floor(s.hours / 24)} · ${s.hours % 24} h</span>${button("Exportar", "backup")}</div>
 <nav aria-label="Secciones de campaña">${tabs.map((label, i) => `<button data-do="tab:${i}" aria-pressed="${i === tab}" ${busy && ([1, 3].includes(i) || (i === 4 && (s.dead || s.event || s.battle))) ? "disabled" : ""}>${label}</button>`).join("")}</nav>
 <div class="pane" data-panel="${tab}">${content}</div></div>`;
}
