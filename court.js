function portrait(n) {
  const dragon = n.id === "nocthar",
    hood = n.id === "stranger",
    bram = n.id === "bram";
  const [sky, coat, hair] = {
    elira: ["#42716d", "#163c3d", "#963f28"],
    bram: ["#9d6338", "#552e26", "#543124"],
    stranger: ["#48536b", "#161a25", "#0b1019"],
    nocthar: ["#695497", "#201932", "#161320"],
  }[n.id];
  const mirror = (shape) =>
    shape + '<g transform="translate(160 0) scale(-1 1)">' + shape + "</g>";
  return `<svg class="portrait" viewBox="0 0 160 190" aria-hidden="true">
 <rect width="160" height="190" fill="${sky}"/>
 <circle cx="80" cy="82" r="68" fill="#121422" opacity=".36"/>
 <g stroke="#efcb87" fill="none" opacity=".7">
 <circle cx="80" cy="82" r="63"/><path d="M80 6L151 90 80 156 9 90Z"/>
 ${Array.from({ length: 24 }, (_, i) => `<path transform="rotate(${15 * i} 80 82)" d="M80 9v7"/>`).join("")}
 </g>
 ${
   dragon
     ? `<path fill="#151323" stroke="#a892d5" d="M36 190Q102 140 58 99L110 81Q154 122 124 190"/>
 ${mirror('<path fill="#191724" stroke="#b49cd9" d="M67 66L20 18 33 66 9 54 41 107 26 110 64 133Z"/><path fill="#594674" d="M47 80L21 67 44 97Z"/>')}
 <path fill="#10111a" stroke="#80769e" d="M80 25L127 79 104 119 101 139 80 151 59 139 56 119 33 79Z"/>
 ${mirror('<path fill="#433658" d="M79 95L40 67 62 68 50 49 79 72Z"/><path fill="#cb88ff" d="M45 81Q49 104 72 96Z"/><path stroke="#111" stroke-width="3" d="M57 88v9M62 131l9 2"/><path fill="#85809a" d="M60 130l7-3-4 9Z"/>')}
 <path fill="#504361" d="M80 36L93 55 80 68 67 55ZM80 100L97 122 80 117 63 122Z"/>
 <path stroke="#8f78ba" fill="none" d="M78 156l18 6 19-22M68 171l26 6 24-23"/>`
     : `<path fill="${hair}" d="M21 151Q23 32 80 24Q136 29 142 156Z"/>
 <path fill="#ad6a50" d="M63 93H97V153H63Z"/>
 <path fill="${hood ? "#10131c" : "#d69a72"}" d="M43 65Q80 12 117 65L111 102 92 122 76 125 51 105Z"/>
 <path fill="#251323" opacity=".26" d="M80 45L117 65 111 102 92 122 76 125 88 98 79 94Z"/>
 ${mirror(`<path stroke="${hood ? "#363242" : hair}" stroke-width="4" d="M52 75l19 3"/><path fill="${hood ? "#e2c17a" : "#fff2cd"}" d="M53 82Q62 77 71 83Q61 88 53 82"/><circle cx="63" cy="82" r="3" fill="#20262a"/>`)}
 ${
   hood
     ? '<path fill="#282c3c" d="M20 153L32 53 80 14 124 46 148 150 108 112 116 67 78 49 45 72 55 111Z"/><path fill="#1b1d2a" d="M40 91L119 86 105 145 58 139Z"/>'
     : `<path fill="none" stroke="#733d33" stroke-width="2" d="M80 83l-5 12h8M69 105q11 4 22-1"/>
 ${
   bram
     ? '<path fill="#58372b" d="M38 66Q80 40 122 66L104 37 67 29 42 44ZM45 81L68 99 80 96 94 99 115 82 107 126 80 145 52 122ZM66 107L80 113 96 107Z" fill-rule="evenodd"/><path stroke="#cbad89" d="M58 109l9 14M98 110l-10 23M76 120l4 15"/>'
     : '<path fill="#963f28" d="M32 145Q8 48 70 29Q119 16 129 94L92 51Q87 65 48 77L53 139Z"/><path stroke="#ec9456" fill="none" d="M32 116Q21 70 66 42M45 69Q68 62 84 43"/><path fill="#ffd98a" d="M113 90l5 11-5 9-5-9Z"/>'
 }`
 }
 <path fill="${coat}" d="M0 190L8 150 48 118 80 148 114 116 153 148 160 190Z"/>
 ${mirror('<path fill="none" stroke="#ceac70" stroke-width="2" d="M8 163L43 133 80 157M25 190L39 151 71 162"/>')}
 <path fill="#f1cc86" d="M80 143l10 13-10 13-10-13Z"/><circle cx="80" cy="156" r="5" fill="${sky}"/>`
 }
 </svg>`;
}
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
const symbols = [
  [
    "Bastón",
    "Foco arcano",
    "M8 44L30 13 27 6 39 3 43 12 34 16 12 45ZM34 8l4 2-4 2Z",
  ],
  [
    "Túnica",
    "Vestimenta",
    "M17 5L5 12 3 26 11 29 15 20 10 43H38L33 20 37 29 45 26 43 12 31 5 24 14ZM15 24H33V27H15Z",
  ],
  [
    "Grimorio",
    "Libro de magia",
    "M8 5H40V43H8ZM13 5V43H15V5ZM27 12L19 24 27 36 35 24Z",
  ],
  [
    "Daga",
    "Combate · 1d4 + 1 a 1,5 m",
    "M6 39L17 28 11 22 14 19 20 24 36 6 44 4 42 13 25 29 30 35 26 38 21 32 10 44Z",
  ],
  [
    "Poción de curación",
    "Recupera 2d4 PV",
    "M17 4H31V10H29V16A15 15 0 1 1 19 16V10H17ZM21 20V26H15V32H21V38H27V32H33V26H27V20Z",
    "#d96866",
  ],
  [
    "Poción de maná",
    "Recupera 10 PM",
    "M16 4H32V10H29V15L43 36 37 43H11L5 36 19 15V10H16ZM24 20L17 32 24 39 31 32Z",
    "#938ce7",
  ],
  [
    "Amuleto",
    "Recuerdo de la familia adoptiva",
    "M5 4L24 21 43 4 27 24 36 33 24 45 12 33 21 24ZM24 27L18 33 24 39 30 33Z",
  ],
  [
    "Mochila",
    "Contenedor de viaje",
    "M8 13H16V5H32V13H40V43H8ZM19 9V13H29V9ZM9 22V25H39V22ZM21 20H27V30H21Z",
  ],
  [
    "Ración",
    "Reduce el hambre en 40 puntos",
    "M4 37Q3 8 34 6Q47 6 43 20Q36 43 11 43ZM14 19L24 31 19 21ZM23 13L33 25 28 15Z",
  ],
  [
    "Agua",
    "Provisión de viaje",
    "M24 3Q55 42 24 45Q-7 42 24 3ZM14 27Q12 39 25 39Q17 36 14 27Z",
    "#74b9cd",
  ],
  [
    "Manta",
    "Abrigo de viaje",
    "M4 12H36Q48 23 36 36H4Q-2 24 4 12ZM10 14Q18 24 10 34Q22 24 10 14ZM26 12H30V36H26Z",
  ],
  [
    "Sello",
    "Cera blanca partida en dos",
    "M20 4L14 21 25 27 15 42Q-12 22 20 4ZM27 4Q59 25 22 44L32 25 21 19Z",
    "#eee6d3",
  ],
];
function symbol(i) {
  const [, description, path, color = "#d2ac6d"] = symbols.find(([key]) =>
    i.name.startsWith(key),
  ) || ["", "Objeto", "M24 4L44 24 24 44 4 24Z"];
  return {
    description,
    svg: `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill-rule="evenodd" fill="${color}" d="${path}"/></svg>`,
  };
}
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
