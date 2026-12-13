import { picker } from "./world.js";

export function identity(world, n) {
  const pick = picker(world.seed + "/resident/" + n.id);
  return {
    age: pick([21, 28, 34, 45, 52, 63]),
    trait: pick(["Solidario", "Cauto", "Emprendedor"]),
    coat: pick(["#416979", "#a85646", "#705380", "#527355"]),
    skin: pick(["#a66747", "#d59866", "#f0bf93"]),
    hair: pick(["#2b2021", "#74402a", "#aea494"]),
  };
}
export function region(s, t) {
  return s.regions?.[t.id] ?? { shortage: 0, risk: 0, patrol: 0 };
}
export function bulletin(s, t, day, text) {
  s.news ??= [];
  s.news.unshift("Día " + (day + 1) + " · " + t.name + " · " + text);
  s.news.length = Math.min(36, s.news.length);
}
export function daily(w, s, t, day) {
  s.regions ??= {};
  const r = (s.regions[t.id] = region(s, t));
  const pick = picker(w.seed + "/supply/" + day + "/" + t.id);
  const neighbor = w.towns[pick(t.links)];
  const delay =
    pick([true, false, false, false]) || region(s, neighbor).risk >= 3;
  if (delay && r.patrol === 0) {
    s.shifts[t.id] = Math.min(6, s.shifts[t.id] + 1);
    if (!r.shortage)
      bulletin(s, t, day, "Se retrasa la caravana de " + neighbor.name + ".");
  }
  const scarce = s.shifts[t.id] > 0;
  r.shortage = Math.max(0, Math.min(5, r.shortage + (scarce ? 1 : -1)));
  if (r.patrol) {
    r.patrol--;
    r.risk = Math.max(0, r.risk - 2);
    s.shifts[t.id] = Math.max(1 - t.price, s.shifts[t.id] - 1);
    if (!r.patrol) bulletin(s, t, day, "Se reabre el paso comercial.");
  } else {
    r.risk = Math.min(4, Math.max(0, r.risk + (r.shortage >= 2 ? 1 : -1)));
    if (r.risk === 1 && scarce)
      bulletin(s, t, day, "Hay robos en los caminos por falta de suministros.");
    if (r.risk >= 3) {
      r.patrol = 2;
      bulletin(s, t, day, "El consejo contrata una patrulla durante dos días.");
    }
  }
  if (s.stalls?.includes(t.id)) {
    const income = Math.max(0, 4 - r.shortage - r.risk);
    s.hero.gold += income;
    bulletin(s, t, day, "Tu puesto rindió " + income + " monedas.");
  }
  const n = pick(t.people),
    trait = identity(w, n).trait;
  if (scarce && trait === "Solidario" && r.shortage >= 2) {
    s.shifts[t.id]--;
    n.mem.push("Compartí mis reservas el día " + (day + 1) + ".");
    bulletin(s, t, day, n.name + " repartió reservas.");
  }
  if (t.people.length > 1) {
    const other = pick(t.people.filter((x) => x !== n));
    const delta = scarce && trait !== "Solidario" ? -1 : 1;
    for (const [a, b] of [
      [n, other],
      [other, n],
    ]) {
      a.bonds ??= {};
      a.bonds[b.id] = Math.max(-10, Math.min(10, (a.bonds[b.id] ?? 0) + delta));
      if (Math.abs(a.bonds[b.id]) === 3 && Math.sign(a.bonds[b.id]) === delta) {
        const event = (delta > 0 ? "Amistad con " : "Rivalidad con ") + b.name;
        a.mem.push(event);
        if (a === n) bulletin(s, t, day, n.name + " · " + event);
      }
    }
  }
}
