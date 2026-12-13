import { stock, attending, replenish, nearby } from "./neighbors.js";
import { tick, price } from "./lands.js";
import { identity, region } from "./life.js";
export const basics = {
  hunger: 0,
  fatigue: 0,
  xp: 0,
  level: 1,
  mana: 0,
  learned: false,
  cloak: false,
  integrity: 6,
  reinforced: false,
  wound: false,
  practice: 0,
};
export function penalty(h) {
  return (
    Number(h.wound) * 2 +
    Number(h.hunger >= 75) * 2 +
    Number(h.fatigue >= 75) * 2
  );
}
export function gain(s, amount) {
  const h = s.hero;
  h.xp += amount;
  while (h.xp >= h.level * 30) {
    h.xp -= h.level * 30;
    h.level++;
    h.max += 3;
    h.hp += 3;
    s.log.push("Nivel " + h.level + " · +3 PV máximos.");
  }
}
export function defeat(c) {
  const s = c.state;
  if (c.world.settings.death === "Permanente") {
    s.dead = true;
    delete s.battle;
    s.log.push("Fin de esta vida.");
  } else {
    const saved = structuredClone(c.checkpoint);
    c.state = saved.state;
    c.world.towns.forEach((t, i) => (t.people = saved.people[i]));
    c.state.log.push("Has muerto. Regresas al último descanso.");
  }
}
export function duel(c, action, roll) {
  const s = c.state,
    h = s.hero,
    f = s.battle;
  if (action === "leave") {
    delete s.battle;
    s.log.push("Abandonas el desafío.");
    return;
  }
  if (
    !["strike", "guard", "spark", "step", "cover", "aid", "ward"].includes(
      action,
    )
  )
    return;
  if (action === "aid" && (!h.companion || f.assisted || h.hp >= h.max)) return;
  if (action === "ward" && (!h.learned || h.mana < 4 || h.practice < 3)) return;
  if (action === "cover" && f.range === 3) return;
  if (
    (action === "spark" && (!h.learned || h.mana < 3)) ||
    (action === "strike" && f.range > 1)
  )
    return;
  f.turn++;
  let line = "Ronda " + f.turn + " · ";
  if (action === "cover") {
    f.range = Math.min(3, f.range + 2);
    line += "Te alejas tras las columnas.";
  }
  if (action === "ward") {
    h.mana -= 4;
    f.ward = 2;
    line += "Barrera activa durante dos rondas.";
  }
  if (action === "aid") {
    f.assisted = true;
    h.hp = Math.min(h.max, h.hp + 6);
    h.wound = false;
    line += h.companion + " te atiende.";
  }
  if (action === "step") {
    f.range = 1;
    line += "Acortas la distancia.";
  }
  if (action === "guard") {
    h.mana = Math.min(h.learned ? 12 : 0, h.mana + 2);
    line += "Te proteges.";
  }
  if (action === "spark" || action === "strike") {
    const magic = action === "spark";
    if (magic) {
      h.mana -= 3;
      h.practice++;
      if (h.practice === 3) line += "Aprendes Barrera. ";
    }
    const d = roll(),
      bonus =
        Math.floor(((magic ? h.wit : h.strength) - 10) / 2) +
        h.level +
        2 -
        penalty(h);
    const hit = d === 20 || (d !== 1 && d + bonus >= 12);
    const damage = hit ? (magic ? 6 : 4) * (d === 20 ? 2 : 1) : 0;
    f.hp -= damage;
    line +=
      "d20 (" + d + ") + " + bonus + " contra 12 · " + damage + " de daño.";
  }
  if (h.companion && f.hp > 0 && action !== "aid" && f.turn % 2 === 0) {
    const ally = roll();
    const dmg = ally + 3 >= 12 ? 2 : 0;
    f.hp -= dmg;
    line +=
      " " + h.companion + " · d20 (" + ally + ") + 3 · " + dmg + " de daño.";
  }
  if (f.hp <= 0) {
    delete s.battle;
    h.gold += 5;
    s.log.push(line + " Victoria · +5 monedas y 15 EXP.");
    gain(s, 15);
    return;
  }
  if (f.range > 1) {
    f.range--;
    line += " Se aproxima.";
  } else {
    const d = roll(),
      def =
        11 +
        Number(h.cloak) * (h.reinforced ? 3 : 2) +
        (action === "guard" ? 6 : 0);
    const damage = d + 3 >= def ? (f.ward ? 0 : 3) : 0;
    if (damage && h.cloak && --h.integrity === 0) {
      h.cloak = false;
      line += " La capa se ha desgastado.";
    }
    if (damage && h.hp - damage <= h.max / 3 && !h.wound) {
      h.wound = true;
      line += " Herida · −2 a tus tiradas.";
    }
    h.hp -= damage;
    line +=
      " Rival d20 (" + d + ") + 3 contra " + def + " · −" + damage + " PV.";
  }
  if (f.ward) f.ward--;
  s.log.push(line);
  if (h.hp <= 0) defeat(c);
}
export const rooms = [
  ["Comedor", "Dormitorio"],
  ["Puestos", "Almacén"],
  ["Sala", "Patio"],
  ["Banco de trabajo", "Depósito"],
  ["Lectura", "Colección"],
  ["Santuario", "Claustro"],
];
export function shop(t, s) {
  return [
    ["Pan", price(t, s)],
    ["Bálsamo", 5],
    ["Capa", 8],
  ];
}
export function service(c, action, id, roll) {
  const { world: w, state: s } = c,
    h = s.hero,
    t = w.towns[s.place],
    b = s.building;
  const log = (text) => s.log.push(text);
  if (action === "use") {
    const item = h.items[id];
    if (item === "Capa") {
      if (!h.integrity) return;
      h.cloak = !h.cloak;
      log(
        h.cloak
          ? "Capa equipada · +" + (h.reinforced ? 3 : 2) + " defensa."
          : "Guardas la capa.",
      );
      return;
    }
    if (item === "Pan" && h.hunger) h.hunger = Math.max(0, h.hunger - 45);
    else if (item === "Bálsamo" && (h.wound || h.hp < h.max)) {
      h.wound = false;
      h.hp = Math.min(h.max, h.hp + 8);
    } else return;
    h.items.splice(id, 1);
    log("Usas " + item + ".");
    return;
  }
  if (s.wild || s.trip) return;
  if (b === 3 && !s.room && h.items.includes("Capa")) {
    if (action === "mend" && h.integrity < 6 && h.gold >= 2) {
      h.gold -= 2;
      h.integrity = 6;
      log("Reparas la capa.");
      return;
    }
    if (action === "reinforce" && !h.reinforced && h.gold >= 8) {
      h.gold -= 8;
      h.reinforced = true;
      h.integrity = 6;
      log("Capa reforzada · +3 defensa.");
      return;
    }
  }
  if (
    action === "house" &&
    b === 2 &&
    s.room === 1 &&
    h.gold >= 25 &&
    !s.homes?.includes(t.id)
  ) {
    h.gold -= 25;
    s.homes ??= [];
    s.homes.push(t.id);
    log(
      "Compras una vivienda en " +
        t.name +
        ". Dormir aquí ya no cuesta monedas.",
    );
    return;
  }
  if (
    action === "stall" &&
    b === 1 &&
    s.room === 1 &&
    h.gold >= 35 &&
    !s.stalls?.includes(t.id)
  ) {
    h.gold -= 35;
    s.stalls ??= [];
    s.stalls.push(t.id);
    log("Abres un puesto en " + t.name + ".");
    return;
  }
  if (action === "room" && rooms[b]?.[id]) {
    s.room = id;
    return;
  }
  if (["buy", "sell", "stall"].includes(action) && !attending(w, s, t)) {
    log("El mercado está cerrado.");
    return;
  }
  if (action === "buy" && b === 1 && !s.room) {
    const offer = shop(t, s)[id];
    if (!offer || offer[1] > h.gold || !stock(s, t)[id]) return;
    replenish(s, t, 0);
    s.markets[t.id][id]--;
    h.gold -= offer[1];
    h.items.push(offer[0]);
    log("Compras " + offer[0] + ".");
  } else if (action === "sell" && b === 1 && s.room === 1 && h.items[id]) {
    if (
      h.items[id] === "Capa" &&
      h.items.filter((v) => v === "Capa").length === 1
    ) {
      h.cloak = false;
      h.reinforced = false;
      h.integrity = 6;
    }
    const item = h.items.splice(id, 1)[0];
    const k = shop(t, s).findIndex(([name]) => name === item);
    if (k >= 0) {
      replenish(s, t, 0);
      s.markets[t.id][k]++;
    }
    h.gold++;
    log("Vendes " + item + " por una moneda.");
  } else if (action === "meal" && b === 0 && !s.room && h.gold >= 2) {
    h.gold -= 2;
    tick(c, 1);
    h.hunger = 0;
    log("Comes en la posada.");
  } else if (
    action === "craft" &&
    b === 3 &&
    !s.room &&
    h.items.includes("lavanda")
  ) {
    h.items.splice(h.items.indexOf("lavanda"), 1, "Bálsamo");
    tick(c, 1);
    gain(s, 4);
    log("Preparas bálsamo con lavanda.");
  } else if (
    action === "learn" &&
    b === 3 &&
    s.room === 1 &&
    !h.learned &&
    w.settings.magic !== "Nula" &&
    h.gold >= 6
  ) {
    h.gold -= 6;
    tick(c, 3);
    h.learned = true;
    h.mana = 12;
    log("Aprendes Chispa. Puedes lanzarla en los desafíos.");
  } else if (action === "read" && b === 4 && !s.room) {
    tick(c, 3);
    gain(s, 3);
    log(w.history.at(-1) || "Estudias los archivos locales.");
  } else if (action === "heal" && b === 5 && !s.room && h.gold >= 3) {
    h.gold -= 3;
    h.hp = h.max;
    h.wound = false;
    log("Recuperas la salud en el santuario.");
  } else if (
    action === "gift" &&
    t.people[id] &&
    nearby(w, s, t, id) &&
    h.items.includes("Pan")
  ) {
    const n = t.people[id];
    h.items.splice(h.items.indexOf("Pan"), 1);
    n.trust += identity(w, n).trait === "Cauto" ? 1 : 2;
    n.hungry = false;
    n.personal ??= [];
    n.personal.push("compartiste tu pan conmigo");
    n.personal = n.personal.slice(-6);
    n.mem.push(h.name + " compartió pan conmigo.");
    log(n.name + " acepta el pan.");
  } else if (action === "challenge" && b === 3 && !s.room) {
    tick(c, 1);
    const player = roll(),
      enemy = roll();
    s.battle = {
      range: player >= enemy ? 3 : 2,
      hp: 12 + region(s, t).risk,
      turn: 0,
    };
    log(
      "Iniciativa · " +
        player +
        " frente a " +
        enemy +
        ". " +
        (player >= enemy ? "Empiezas tú." : "El autómata avanza primero."),
    );
  }
}
