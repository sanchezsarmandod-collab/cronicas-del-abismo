import { meals, replenish, vendor } from "./neighbors.js";
import { daily, region } from "./life.js";
import { picker } from "./world.js";
const types = [
  ["Monte", 8, "cristal de roca"],
  ["Sierra", 12, "ópalo"],
  ["Lago", 4, "junco azul"],
  ["Mar", 7, "ámbar"],
  ["Bosque", 5, "resina"],
  ["Valle", 3, "lavanda"],
];
const titles = [
  "las Campanas Hundidas",
  "los Siete Velos",
  "la Luna Rota",
  "los Reyes Ausentes",
  "las Dos Auroras",
  "la Última Luz",
  "las Garzas",
  "los Ecos",
  "la Bruma Verde",
  "la Estrella Caída",
];
export function district(w, t) {
  const pick = picker(w.seed + "/district/" + t.id);
  const [kind, hours, loot] =
    types[(t.id + picker(w.seed)([0, 1, 2, 3, 4, 5])) % types.length];
  const city = t.links.length >= 3 || t.id === 0;
  const suffix = pick(titles);
  const names = [
    "Posada del " + pick(["Ciervo", "Mirlo", "Sauce", "Búho"]),
    "Mercado de " + t.name,
    "Casa de " + t.people[0].name.split(" ")[0],
    "Taller de " + t.resource,
    "Archivo de " + t.realm,
    "Templo de " + t.faith,
  ];
  return {
    city,
    names: names.slice(0, city ? 6 : 4),
    kind,
    hours,
    loot,
    name: kind + " de " + suffix + " · " + t.name,
  };
}
export function road(w, from, to, h) {
  const pair = [from.id, to.id].sort((a, b) => a - b);
  const pick = picker(w.seed + "/road/" + pair.join("-"));
  const length = Math.hypot(from.x - to.x, from.y - to.y);
  return {
    name: pick(["Calzada", "Senda", "Camino", "Paso"]) + " de " + pick(titles),
    hours: Math.max(
      2,
      Math.ceil(length / 7) + to.cost - (h.talent === "Orientación" ? 1 : 0),
    ),
  };
}
export function weather(w, t, hours) {
  return picker(w.seed + "/sky/" + t.id + "/" + Math.floor(hours / 12))([
    "Despejado",
    "Bruma",
    "Lluvia",
    "Despejado",
    t.climate === "frío" ? "Nevada" : "Viento",
  ]);
}
export const price = (t, s) => Math.max(1, t.price + (s.shifts?.[t.id] ?? 0));
export function tick(c, hours) {
  const { state: s, world: w } = c;
  const end = s.hours + hours;
  let cursor = s.hours;
  s.hero.hunger = Math.min(100, s.hero.hunger + hours * 3);
  s.hero.fatigue = Math.min(100, s.hero.fatigue + hours * 2);
  for (
    let day = Math.floor(s.hours / 24) + 1;
    day <= Math.floor(end / 24);
    day++
  ) {
    meals(w, s, cursor, day * 24);
    cursor = day * 24;
    for (const town of w.towns) {
      const change = picker(w.seed + "/trade/" + day + "/" + town.id)([
        -1, 0, 1,
      ]);
      s.shifts ??= {};
      s.shifts[town.id] = Math.max(
        1 - town.price,
        Math.min(6, (s.shifts[town.id] || 0) + change),
      );
    }
    for (const town of w.towns) {
      daily(w, s, town, day);
      if (s.markets?.[town.id] && region(s, town).shortage < 2)
        replenish(s, town, 2);
    }
  }
  meals(w, s, cursor, end);
  s.hours = end;
}
export function encounter(c, roll) {
  const { world: w, state: s } = c,
    t = w.towns[s.place];
  const sky = weather(w, t, s.hours);
  const traveling = !!s.trip;
  if (
    roll() >
    (traveling ? 8 + region(s, t).risk : 4) + (sky === "Despejado" ? 0 : 3)
  )
    return;
  const index = (roll() - 1) % t.people.length,
    n = t.people[index];
  const location = s.trip?.name || (s.wild ? district(w, t).name : t.name);
  const value = price(t, s);
  const issue =
    traveling || s.wild
      ? sky === "Lluvia" || sky === "Nevada"
        ? "barro"
        : "caravana"
      : value > t.price
        ? "escasez"
        : s.hours % 24 < 6
          ? "vigilia"
          : "feria";
  const description = {
    barro:
      "El agua arrastra la carga de " +
      t.resource +
      ". Una carreta bloquea el paso.",
    caravana:
      "Una caravana de " +
      t.resource +
      " busca guía antes de que cambie el tiempo.",
    escasez:
      "El precio de " +
      t.resource +
      " ha subido. Faltan manos para descargar suministros.",
    vigilia: "La ronda nocturna busca compañía hasta el relevo.",
    feria:
      "Los puestos de " +
      t.resource +
      " rebosan. Hace falta ayuda con el reparto.",
  }[issue];
  const duration = issue === "barro" ? 3 : issue === "vigilia" ? 2 : 1;
  const reward = value + duration + Number(n.trust > 2);
  const text =
    location +
    " · " +
    sky +
    ". " +
    description +
    " " +
    (traveling || s.wild ? "La expedición trabaja para " : "Te llama ") +
    n.name +
    ".";
  s.event = { index, duration, reward, text, issue };
  s.log.push(text);
}
export function resolve(c, help) {
  const { state: s, world: w } = c,
    e = s.event,
    t = w.towns[s.place],
    n = t.people[e.index];
  if (help) {
    tick(c, e.duration);
    s.hero.gold += e.reward;
    n.trust += 2;
    n.mem.push(s.hero.name + " ayudó durante la jornada de " + e.issue + ".");
    s.shifts ??= {};
    s.shifts[t.id] = Math.max(1 - t.price, (s.shifts[t.id] || 0) - 1);
    s.log.push(
      "Ayudaste a " + n.name + " · +" + e.reward + " monedas · +2 confianza.",
    );
  } else s.log.push("Seguiste con tus planes.");
  delete s.event;
}

// Las peticiones aparecen y desaparecen con los precios de mercados vecinos.
export function demand(w, s) {
  const origin = w.towns[s.place];
  return origin.links
    .map((i) => w.towns[i])
    .filter((t) => price(t, s) > t.price && t.resource !== origin.resource)
    .sort((a, b) => price(b, s) - price(a, s))[0];
}
export function freight(c, action) {
  const { world: w, state: s } = c,
    t = w.towns[s.place];
  if (action === "load" && !s.cargo) {
    const dest = demand(w, s);
    if (!dest) return;
    s.cargo = {
      from: t.id,
      to: dest.id,
      due: s.hours + 24,
      pay: price(dest, s) + 4,
    };
    s.log.push(
      "Recoges un envío de " +
        t.resource +
        " para " +
        dest.name +
        ". Tienes un día para entregarlo.",
    );
  } else if (action === "deliver" && s.cargo?.to === t.id) {
    const payment = s.hours <= s.cargo.due ? s.cargo.pay : 2;
    s.shifts ??= {};
    s.hero.gold += payment;
    replenish(s, t, 3);
    const trader = t.people[vendor(t)];
    trader.deliveryHour = s.hours;
    trader.deliveryDay = Math.floor(s.hours / 24);
    trader.mem.push(s.hero.name + " reabasteció el mercado.");
    s.shifts[t.id] = Math.max(1 - t.price, (s.shifts[t.id] || 0) - 2);
    const n = t.people[0];
    n.trust++;
    n.mem.push(
      s.hero.name +
        " trajo " +
        w.towns[s.cargo.from].resource +
        " desde " +
        w.towns[s.cargo.from].name +
        ".",
    );
    s.log.push(
      "Entrega en " +
        t.name +
        " · +" +
        payment +
        " monedas. Baja el precio local.",
    );
    delete s.cargo;
  } else if (action === "cancel" && s.cargo) {
    delete s.cargo;
    s.log.push("Dejas el envío a otra persona.");
  }
}
