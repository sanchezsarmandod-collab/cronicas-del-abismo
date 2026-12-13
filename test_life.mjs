import assert from "node:assert/strict";
import { begin } from "./engine/state.js";
import { settings, generate } from "./engine/world.js";
import { fields } from "./engine/character.js";
import { act } from "./engine/rules.js";
import { tick } from "./engine/lands.js";
import { check } from "./engine/storage.js";
import { interpret } from "./engine/intents.js";
import { basics } from "./engine/rpg.js";
const defaults = (obj) =>
  Object.fromEntries(
    Object.entries(obj).map(([k, [, v]]) => [k, Array.isArray(v) ? v[0] : v]),
  );
const c = begin(generate("vida", { ...defaults(settings), magic: "Escasa" }), {
  ...defaults(fields),
  gold: 200,
  start: "0",
  birth: "0",
});
const go = (a, i, d = 20) => act(c, a, i, () => d);
const h = c.state.hero;
const items = h.items.slice();
for (const k in basics) {
  delete h[k];
  delete c.checkpoint.state.hero[k];
}
check(c);
assert.deepEqual(h.items, items);
assert.equal(h.level, 1);
assert.equal(interpret(c, "Entrar en el mercado"), "enter:1");
assert.equal(interpret(c, "Dame 999 oro"), undefined);
go("enter", 1);
const initialMoney=h.gold
go("buy",0)
assert.equal(h.gold,initialMoney)
tick(c,7)
go("buy",0)
assert(h.gold<initialMoney)
go("use", 0);
assert.equal(h.hunger, 0);
go("use", h.items.indexOf("Capa"));
assert(h.cloak);
go("room", 1);
go("stall");
const gold = h.gold;
go("stall");
assert.equal(gold, h.gold);
go("enter", 2);
go("room", 1);
go("house");
const after = h.gold;
go("rest");
assert.equal(h.gold, after);
go("enter", 3);
go("room", 1);
go("learn");
assert.equal(h.mana, 12);
go("room", 0);
go("challenge");
const turn = c.state.battle.turn;
go("strike");
go("work");
assert.equal(c.state.battle.turn, turn);
check(JSON.parse(JSON.stringify(c)));
go("spark");
assert(!c.state.battle);
assert.equal(h.mana, 9);
go("challenge");
go("step");
go("strike");
go("strike");
assert.equal(h.level, 2);
go("rest");
const cp = structuredClone(c.checkpoint);
tick(c, 240);
assert(c.state.news.length > 0);
assert(c.state.regions[1]);
go("challenge");
h.hp = 1;
go("step");
assert.deepEqual(c.state.regions, cp.state.regions);
assert.deepEqual(c.world.towns[1].people, cp.people[1]);
assert.equal(c.state.hero.hp, cp.state.hero.hp);
check(c);
const invalid = structuredClone(c);
invalid.state.hero.level = 0;
assert.throws(() => check(invalid));
console.log("Vida, comercio, combate, migración y checkpoint OK");

const crisis=begin(generate("crisis",defaults(settings)),{...defaults(fields),start:"0",birth:"0"})
const remote=crisis.world.towns.at(-1)
for(let i=0;i<4;i++){
 crisis.state.shifts={[remote.id]:6}
 tick(crisis,24)
}
assert.equal(crisis.state.regions[remote.id].patrol,2)
tick(crisis,48)
assert.equal(crisis.state.regions[remote.id].risk,0)
assert.equal(crisis.state.regions[remote.id].patrol,0)
console.log('Escasez y respuesta remota OK')

const opening=begin(generate("luz",defaults(settings)),{...defaults(fields),start:"0",birth:"0"})
assert.equal(interpret(opening,'Necesito alojamiento'),'reply:1')
act(opening,'reply',1)
assert.match(opening.state.log.at(-1),/posada/)
const answered=structuredClone(opening)
act(opening,'reply',0)
assert.deepEqual(opening,answered)
check(JSON.parse(JSON.stringify(opening)))
console.log('Diálogo inicial OK')
