import { weather } from "./lands.js";
import { identity } from "./life.js";
import { picker } from "./world.js";

export function face(w, n) {
  const a = identity(w, n);
  const look = picker(w.seed + n.id)(["bram", "elira"]);
  return portrait({ id: look }, [a.coat, "#1c303a", a.hair, a.skin])
    .replaceAll("#963f28", a.hair)
    .replaceAll("#58372b", a.hair);
}
export function icon(name) {
  const alias = {
    Pan: "Ración",
    Bálsamo: "Poción de curación",
    ámbar: "Amuleto",
  };
  return symbol({ name: Object.hasOwn(alias, name) ? alias[name] : name }).svg;
}
export function greeting(t) {
  const n = t.people[0];
  return (
    n.name +
    " — " +
    (n.trust < 0
      ? "¿Otra vez por aquí?"
      : n.trust > 0
        ? "¡Qué gusto volver a verte!"
        : "¿Primera vez en " + t.name + "?") +
    " ¿Buscas trabajo o solo un lugar donde pasar la noche?"
  );
}
export const replies = [
  "Busco trabajo",
  "Necesito alojamiento",
  "Solo estoy de paso",
];
export function answer(c, id) {
  const { world: w, state: s } = c,
    t = w.towns[s.place],
    n = t.people[0];
  if (!s.opening || !replies[id]) return;
  delete s.opening;
  s.log.push(s.hero.name + " — " + replies[id] + ".");
  const line = [
    "En el mercado siempre necesitan manos. Si tienes seis horas, puedes empezar hoy.",
    "Hay una posada cerca de aquí. Dos monedas por una cama.",
    "Entonces mira el mapa antes de salir. La primera senda lleva a " +
      w.towns[t.links[0]].name +
      ".",
  ][id];
  s.log.push(n.name + " — " + line);
  n.mem.push(s.hero.name + " me dijo «" + replies[id] + "».");
  n.personal = [
    ["buscabas trabajo", "buscabas alojamiento", "estabas de paso"][id],
  ];
  n.trust += Number(id !== 2);
  s.speaker = 0;
}
export function panorama(w, t, s) {
  const pick = picker(w.seed + t.name);
  const sky = weather(w, t, s.hours);
  const dark = s.hours % 24 < 6 || s.hours % 24 >= 19;
  const repeat = (count, draw) =>
    Array.from({ length: count }, (_, i) => draw(i)).join("");
  return `<svg class="vista" viewBox="0 0 920 224" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${dark ? "#132137" : "#466674"}"/><stop offset="1" stop-color="${dark ? "#987973" : "#fec583"}"/></linearGradient></defs>
 <rect width="920" height="224" fill="url(#sky)"/>
 ${dark ? repeat(86, (i) => `<circle fill="#ffedc5" opacity=".7" r="${(i % 3) * 0.5}" cx="${(i * 173) % 920}" cy="${(i * 71) % 120}"/>`) : ""}
 <circle cx="678" cy="66" r="33" fill="#fff0bf"/><circle cx="678" cy="66" r="43" fill="none" stroke="#fff0be" opacity=".5"/>
 <path fill="#576172" d="M0 125L140 36 219 88 293 55 449 155 600 82 670 123 790 45 920 134V224H0Z"/>
 <path fill="#b3afb0" d="M85 71L140 36 183 64 139 51 132 65 129 51ZM748 73L790 45 830 72 790 56 778 70 779 58Z"/>
 <path fill="#303f50" d="M0 82L162 140 340 95 560 160 740 100 920 72V224H0Z"/>
 ${
   s.wild || s.trip
     ? ""
     : repeat(24, (i) => {
         const x = i * 40,
           y = pick([140, 150, 161, 168]),
           tower = i % 7 === 0;
         return `<g transform="translate(${x} ${y})"><path fill="#1a2733" d="M-21 66V0L0 -${tower ? 66 : 24} 22 0V66Z"/><path fill="#34414a" d="M-21 0H0V66H-21Z"/><path class="windowLight" style="animation-delay:-${i * 0.61}s" fill="#f3bd70" d="M-14 8h5v9h-5Z M7 10h4v6H7Z"/>${tower ? '<path d="M0-64v-19l21 6-21 3" fill="#bf7547" stroke="#202f39"/>' : ""}</g>`;
       })
 }
 ${repeat(28, (i) => `<path fill="#101f26" transform="translate(${(i * 103) % 920} 222) scale(${pick([0.45, 0.8, 1, 1.4])})" d="M0-84L-13-49H-8L-21-25H-13L-29 3H29L13-25H21L8-49H13Z"/>`)}
 ${sky === "Lluvia" || sky === "Nevada" ? repeat(72, (i) => `<path class="fall ${sky === "Nevada" ? "snow" : ""}" style="animation-delay:-${i * 0.137}s" stroke="#f4faff" stroke-width="${sky === "Nevada" ? 3 : 1}" d="M${(i * 139) % 990} -15l-2 ${sky === "Nevada" ? 3 : 11}"/>`) : ""}
 ${sky === "Bruma" ? '<path class="mist" fill="#d0dcd6" opacity=".18" d="M-100 150Q250 126 600 159T1100 123V220H-100Z"/>' : ""}
 </svg>`;
}
