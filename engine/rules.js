import { answer } from "./scene.js";
import { duel, service, penalty, gain, defeat } from "./rpg.js";
import { region } from "./life.js";
import {
  freight,
  road,
  district,
  tick,
  encounter,
  resolve,
  price,
} from "./lands.js";
import { arrival } from "./narrative.js";
import { nearby, greet, initiate, respond } from "./neighbors.js";
import { snapshot } from "./state.js";
function d20() {
  const value = new Uint8Array(1);
  do {
    crypto.getRandomValues(value);
  } while (value[0] >= 240);
  return (value[0] % 20) + 1;
}

export function act(c, action, id, roll = d20) {
  const { world: w, state: s } = c,
    h = s.hero,
    here = w.towns[s.place],
    o = w.settings;
  if (s.dead) return;
  if (action === "reply") return answer(c, id);
  if (action === "respond") return respond(c, id);
  delete s.chat;
  delete s.opening;
  delete s.speaker;

  if (s.battle) return duel(c, action, roll);
  if (s.event) {
    if (action === "help" || action === "pass") resolve(c, action === "help");
    return;
  }
  if (
    [
      "house",
      "stall",
      "use",
      "room",
      "buy",
      "sell",
      "meal",
      "craft",
      "mend",
      "reinforce",
      "learn",
      "heal",
      "gift",
      "challenge",
      "read",
    ].includes(action)
  )
    return service(c, action, id, roll);
  let message;
  if (!s.trip) {
    const site = district(w, here);
    if (action === "go" && !s.wild && here.links.includes(id)) {
      s.trip = { ...road(w, here, w.towns[id], h), to: id };
    } else if (action === "trail") {
      s.trip = { name: site.name, hours: site.hours, to: s.place };
    } else if (action === "explore" && s.wild) {
      tick(c, 2);
      const found = roll() >= 9;
      if (found) h.items.push(site.loot);
      s.log.push(
        found
          ? "Has encontrado " + site.loot + "."
          : "Recorres el paraje sin hallar nada.",
      );
      encounter(c, roll);
      return;
    } else if (action === "wait") {
      tick(c, 2);
      s.log.push("Pasan dos horas.");
      encounter(c, roll);
      initiate(c);
      return;
    } else if (s.wild) return;
    else if (["load", "deliver", "cancel"].includes(action))
      return freight(c, action);
    if (s.trip) {
      s.trip.done = 0;
      delete s.building;
      delete s.room;
    }
  }
  if (s.trip) {
    if (!["go", "trail", "march"].includes(action)) return;
    const journey = s.trip;
    const step = Math.min(
      journey.hours - journey.done,
      Math.ceil(journey.hours / 2),
    );
    tick(c, step);
    journey.done += step;
    if (journey.done < journey.hours) {
      s.log.push(journey.name + " · " + journey.done + " h recorridas.");
      encounter(c, roll);
      return;
    }
    delete s.trip;
    if (journey.to === s.place) {
      s.wild = !s.wild;
      message = "Llegas a " + (s.wild ? journey.name : here.name) + ".";
    } else {
      s.place = journey.to;
      message = arrival(w.towns[s.place], o);
    }
    const d = roll(),
      dc =
        { Baja: 2, Media: 5, Alta: 10 }[o.danger] +
        { Fácil: -2, Normal: 0, Difícil: 3 }[o.difficulty];
    if (
      d + Math.floor((h.wit - 10) / 2) + (h.companion ? 2 : 0) - penalty(h) <
      dc + region(s, here).risk
    ) {
      h.hp -= 4;
      message += " Percance en ruta (d20 " + d + "). −4 PV.";
    }
    if (h.hp <= 0) {
      s.log.push(message);
      defeat(c);
      return;
    }
    gain(s, 2);
  } else if (
    action === "enter" &&
    Number.isInteger(id) &&
    id >= -1 &&
    id < district(w, here).names.length
  ) {
    s.building = id;
    s.room = 0;
    tick(c, 1);
    message =
      id < 0
        ? "Sales a la calle."
        : "Entras en " + district(w, here).names[id] + ".";
  } else if (action === "work") {
    const pay =
      price(here, s) + (h.job ? 2 : 0) + (o.tech === "Industrial" ? 1 : 0);
    h.gold += pay;
    gain(s, 5);
    tick(c, 6);
    message = "Jornada de trabajo · +" + pay + " monedas · +5 EXP.";
  } else if (action === "rest" && (h.gold >= 2 || s.homes?.includes(s.place))) {
    if (!s.homes?.includes(s.place)) h.gold -= 2;
    h.hp = h.max;
    tick(c, 8);
    h.fatigue = 0;
    h.wound = false;
    if (h.learned) h.mana = 12;
    message =
      "Descansas ocho horas." +
      (o.death === "Checkpoint" ? " Punto de retorno guardado." : "");
  } else if (action === "talk" && here.people[id]) {
    if (!nearby(w, s, here, id)) tick(c, 1);
    return greet(c, id);
  } else return;
  s.log.push(message);
  if (!s.dead && ["work", "enter"].includes(action)) encounter(c, roll);
  if (["work", "enter"].includes(action)) initiate(c);
  if (action === "rest") c.checkpoint = snapshot(w, s);
}
