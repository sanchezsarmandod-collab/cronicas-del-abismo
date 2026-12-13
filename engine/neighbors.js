import { identity, region } from "./life.js";
export const axes = [
  "Afecto",
  "Respeto",
  "Miedo",
  "Resentimiento",
  "Familiaridad",
  "Lealtad",
];
export const stock = (s, t) => s.markets?.[t.id] ?? [4, 2, 1];
export function replenish(s, t, amount) {
  s.markets ??= {};
  s.markets[t.id] = stock(s, t).map((v, i) =>
    Math.max(v, Math.min([10, 5, 3][i], v + amount)),
  );
}
export function vendor(t) {
  return Math.max(
    0,
    t.people.findIndex((n) => n.job === "Mercader"),
  );
}
// Solo se simulan comidas al cruzar su hora, incluso durante viajes largos.
export function meals(w, s, start, end) {
  for (let h = start + 1; h <= end; h++) {
    if (h % 24 !== 7 && h % 24 !== 19) continue;
    for (const t of w.towns) {
      const index = (Math.floor(h / 12) + t.id) % t.people.length;
      const n = t.people[index];
      if (stock(s, t)[0] > 0) {
        replenish(s, t, 0);
        s.markets[t.id][0]--;
        n.hungry = false;
      } else if (!n.hungry) {
        n.hungry = true;
        n.mem.push("No quedaba pan en el mercado.");
      }
    }
  }
}
export function locationOf(w, s, t, i) {
  const n = t.people[i],
    hour = s.hours % 24,
    trait = identity(w, n).trait;
  const spot = (building, room, task) => ({ building, room, task });
  if (s.hours === 0 && s.place === t.id && i === 0)
    return spot(-1, 0, "Recibe a los viajeros");
  if (hour < 6 || hour >= 22) return spot(2, 0, "Duerme");
  if ([6, 12, 18].includes(hour)) return spot(-1, 0, "Cruza la plaza");
  if (hour === 7 || hour === 13 || hour === 19)
    return spot(0, 0, n.hungry ? "Busca comida" : "Come en la posada");
  if (hour >= 20)
    return trait === "Cauto"
      ? spot(2, 1, "Descansa")
      : spot(0, 1, "Visita a sus vecinos");
  if (i === vendor(t)) {
    if (
      n.deliveryDay === Math.floor(s.hours / 24) &&
      n.deliveryHour === s.hours
    )
      return spot(1, 1, "Clasifica la entrega");
    return stock(s, t)[0]
      ? spot(1, 0, "Atiende los puestos")
      : spot(1, 1, "Busca provisiones");
  }
  if (n.hungry) return spot(0, 0, "Busca comida");
  if (trait === "Solidario" && region(s, t).shortage >= 2)
    return spot(1, 1, "Organiza el reparto");
  if (trait === "Cauto" && region(s, t).risk >= 2)
    return spot(2, 1, "Evita los caminos");
  if (n.job === "Curandero" && (t.id === 0 || t.links.length >= 3))
    return spot(5, 0, "Atiende a sus vecinos");
  return spot(3, hour < 12 ? 0 : 1, "Trabaja en su oficio");
}
export function attending(w, s, t) {
  return locationOf(w, s, t, vendor(t)).building === 1;
}
export function nearby(w, s, t, i) {
  const p = locationOf(w, s, t, i);
  return (
    !s.trip &&
    !s.wild &&
    s.place === t.id &&
    p.building === (s.building ?? -1) &&
    p.room === (s.room ?? 0) &&
    p.task !== "Duerme"
  );
}
function adjust(n, values) {
  n.social ??= {};
  for (const [key, value] of Object.entries(values)) {
    if (key === "trust") n.trust += value;
    else
      n.social[key] = Math.min(100, Math.max(0, (n.social[key] ?? 0) + value));
  }
}
export function greet(c, i, initiated = false) {
  const { state: s, world: w } = c,
    t = w.towns[s.place],
    n = t.people[i];
  if (!n || s.trip || s.wild) return;
  const p = locationOf(w, s, t, i);
  s.building = p.building;
  s.room = p.room;
  if (p.task === "Duerme") {
    s.log.push(n.name + " duerme. Puedes volver a partir de las 6 h.");
    return;
  }
  s.speaker = i;
  const trait = identity(w, n).trait;
  n.lastChat = s.hours;
  const last = n.personal?.at(-1);
  const prefix = last ? "Recuerdo que " + last + ". " : "";
  let line;
  if (n.trust < 0 || n.social?.Resentimiento > 3) {
    line = "Hoy prefiero que me dejes en paz.";
  } else {
    s.chat = { i };
    const focus = n.hungry
      ? "Hoy me he quedado sin comer. ¿Te sobra algo de pan?"
      : region(s, t).risk >= 2
        ? "Me preocupa el camino. ¿Has oído algo?"
        : trait === "Solidario"
          ? "Siempre hay otra silla en mi mesa. ¿Te quedas un rato?"
          : trait === "Cauto"
            ? "No suelo hablar con desconocidos. ¿Qué te trae por aquí?"
            : "Hay mucho que hacer antes de cerrar. ¿En qué puedo ayudarte?";
    line = prefix + focus;
  }
  s.log.push((initiated ? "Se acerca " + n.name + ". " : "") + p.task + ".");
  s.log.push(n.name + " — " + line);
}
export function initiate(c) {
  const { state: s, world: w } = c,
    t = w.towns[s.place];
  if (
    s.event ||
    s.battle ||
    s.dead ||
    s.chat ||
    s.trip ||
    s.wild ||
    s.hours - (s.lastVisit ?? -12) < 6
  )
    return;
  const i = t.people.findIndex(
    (n, i) =>
      nearby(w, s, t, i) && s.hours - (n.lastChat ?? -24) >= 12 && n.trust >= 0,
  );
  if (i >= 0) {
    s.lastVisit = s.hours;
    greet(c, i, true);
  }
}
export const topics = [
  "¿Cómo estás?",
  "¿Qué se cuenta?",
  "Ofrecer ayuda",
  "Pedir un favor",
  "Despedirme",
  "Exigir explicaciones",
];
export function respond(c, id) {
  const { state: s, world: w } = c,
    t = w.towns[s.place],
    i = s.chat?.i,
    n = t.people[i];
  if (!n || !topics[id] || s.chat.used?.includes(id) || !nearby(w, s, t, i))
    return;
  const trait = identity(w, n).trait;
  const day = Math.floor(s.hours / 24);
  const fresh = n.spokeDay !== day;
  let memory, line;
  if (id === 0) {
    memory = "me preguntaste cómo estaba";
    const remarks = {
      Mercader:
        "Hoy conté las reservas dos veces. No quiero dejar a nadie sin pan.",
      Tejedora:
        "Me duelen los dedos, pero por fin terminé la pieza que tenía en el telar.",
      Curandero:
        "He pasado la mañana ordenando hierbas. Por suerte hoy apenas he tenido visitas.",
      Cartógrafa:
        "Sigo dibujando el camino hacia " +
        w.towns[t.links[0]].name +
        ". ¿Lo conoces?",
      Leñador: "El bosque está tan callado que hasta oigo caer las piñas.",
      Minera:
        "Aún tengo polvo de hierro en el pelo. Una tarde al sol me vendría bien.",
      Agricultora:
        "Estoy pendiente del trigo. Una buena cosecha nos daría un respiro.",
      Pescador: "Echo de menos el silencio de la orilla al amanecer.",
      Pastora: "Las ovejas se han pasado el día buscando sombra.",
    };
    line = n.hungry
      ? "Con el estómago vacío cuesta pensar en otra cosa."
      : trait === "Cauto" && n.trust < 2
        ? "Dormí poco. Cada carro que pasa me despierta."
        : Object.hasOwn(remarks, n.job)
          ? remarks[n.job]
          : "Hoy el trabajo me está dando un respiro.";
    if (fresh)
      adjust(n, { Afecto: 2, trust: s.hero.trait === "Afable" ? 2 : 1 });
  } else if (id === 1) {
    memory = "te interesaste por el pueblo";
    line = region(s, t).risk
      ? "En " + t.name + " han denunciado robos. Ten cuidado al salir."
      : n.mem.filter((x) => x.includes(t.name)).at(-1) ||
        "De lo que ocurre fuera de aquí sé muy poco.";
  } else if (id === 2) {
    if (!s.hero.items.includes("Pan")) return;
    s.hero.items.splice(s.hero.items.indexOf("Pan"), 1);
    n.hungry = false;
    memory = "compartiste tu pan conmigo";
    line = "Me viene muy bien. Gracias, " + s.hero.name + ".";
    adjust(n, {
      Afecto: 2,
      Respeto: 1,
      Lealtad: 1,
      trust: trait === "Cauto" ? 1 : 2,
    });
  } else if (id === 3) {
    memory = "me pediste provisiones";
    if (n.hungry) line = "Hoy tampoco tengo para mí.";
    else if (n.trust < (trait === "Cauto" ? 5 : 3))
      line = "Apenas nos conocemos. No puedo fiarte nada.";
    else if (n.favorDay === day || !stock(s, t)[0])
      line = "No me queda nada que pueda darte hoy.";
    else {
      n.favorDay = day;
      replenish(s, t, 0);
      s.markets[t.id][0]--;
      s.hero.items.push("Pan");
      line = "Toma este pan para el camino.";
      adjust(n, { Lealtad: 1 });
    }
  } else if (id === 5) {
    memory = "me exigiste explicaciones";
    adjust(n, {
      trust: -2,
      Resentimiento: 2,
      Miedo: trait === "Cauto" ? 2 : 1,
    });
    line = "No me hables así. Ya hemos terminado.";
  } else line = "Hasta la próxima, " + s.hero.name + ".";
  if (memory) {
    n.personal ??= [];
    n.personal.push(memory);
    n.personal = n.personal.slice(-6);
    n.mem.push(s.hero.name + " · " + topics[id]);
    if (fresh) {
      adjust(n, { Familiaridad: 1 });
      n.spokeDay = day;
    }
  }
  s.log.push(
    s.hero.name + " — " + (id === 2 ? "Te dejo este pan." : topics[id]),
    n.name + " — " + line,
  );
  if (id === 4 || id === 5) delete s.chat;
  else {
    s.chat.used ??= [];
    s.chat.used.push(id);
  }
}
