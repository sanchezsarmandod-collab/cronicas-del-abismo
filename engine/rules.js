import { arrival } from "./narrative.js";
import { converse } from "./society.js";
import { snapshot } from "./state.js";
function d20() {
  const value = new Uint8Array(1);
  do {
    crypto.getRandomValues(value);
  } while (value[0] >= 240);
  return (value[0] % 20) + 1;
}
export function duration(t, h) {
  return Math.max(1, t.cost - (h.talent === "Orientación" ? 1 : 0));
}
export function act(c, action, id, roll = d20) {
  const { world: w, state: s } = c,
    { hero: h } = s,
    here = w.towns[s.place],
    o = w.settings;
  if (s.dead) return;
  let message;
  if (action === "go" && here.links.includes(id)) {
    const t = w.towns[id];
    s.place = id;
    s.hours += duration(t, h);
    message = arrival(t, o);
    const d = roll(),
      dc =
        { Baja: 2, Media: 5, Alta: 10 }[o.danger] +
        { Fácil: -2, Normal: 0, Difícil: 3 }[o.difficulty];
    if (d + Math.floor((h.wit - 10) / 2) + (h.companion ? 2 : 0) < dc) {
      h.hp -= 4;
      message += " Percance en ruta (d20 " + d + "). −4 PV.";
    }
    if (h.hp <= 0) {
      if (o.death === "Permanente") {
        s.dead = true;
        message += " Fin de esta vida.";
      } else {
        const saved = structuredClone(c.checkpoint);
        c.state = saved.state;
        w.towns.forEach((t, i) => (t.people = saved.people[i]));
        c.state.log.push("Has muerto. Regresas al último descanso.");
        return;
      }
    }
  } else if (action === "work") {
    const pay =
      here.price + (h.job ? 2 : 0) + (o.tech === "Industrial" ? 1 : 0);
    h.gold += pay;
    s.hours += 6;
    message = "Jornada de trabajo · +" + pay + " monedas.";
  } else if (action === "rest" && h.gold >= 2) {
    h.gold -= 2;
    h.hp = h.max;
    s.hours += 8;
    message =
      "Descansas ocho horas." +
      (o.death === "Checkpoint" ? " Punto de retorno guardado." : "");
  } else if (action === "talk" && here.people[id]) {
    message = converse(here.people[id], h);
    s.hours++;
  } else return;
  s.log.push(message);
  if (action === "rest") c.checkpoint = snapshot(w, s);
}
