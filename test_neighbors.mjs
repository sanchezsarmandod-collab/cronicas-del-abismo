import assert from "node:assert/strict";
import { begin } from "./engine/state.js";
import { settings, generate } from "./engine/world.js";
import { fields } from "./engine/character.js";
import { act } from "./engine/rules.js";
import { tick, freight } from "./engine/lands.js";
import { check } from "./engine/storage.js";
import { interpret } from "./engine/intents.js";
import { vendor, stock, locationOf, attending } from "./engine/neighbors.js";
const defaults = (obj) =>
  Object.fromEntries(
    Object.entries(obj).map(([k, [, v]]) => [k, Array.isArray(v) ? v[0] : v]),
  );
let c = begin(generate("vecinos", { ...defaults(settings), density: "4" }), {
  ...defaults(fields),
  gold: 100,
  start: "0",
  birth: "0",
});
const go = (a, i) => act(c, a, i, () => 20);
go("reply", 0);
go("talk", 0);
assert.equal(c.state.hours, 0);
go("respond", 4);
tick(c, 1);
go("talk", 0);
assert.match(c.state.log.at(-1), /duerme/);
assert(!c.state.chat);
tick(c, 3);
go("enter", -1);
assert(c.state.chat);
const i = c.state.chat.i;
const serialized = JSON.stringify(c);
c = check(JSON.parse(serialized));
const t = c.world.towns[0],
  n = t.people[i];
assert.equal(interpret(c, "¿Cómo estás?"), "respond:0");
go("respond", 0);
assert.equal(n.social.Familiaridad, 1);
go("talk", i);
assert.match(c.state.log.at(-1), /me preguntaste/);
go("respond", 2);
assert(!c.state.hero.items.includes("Pan"));
const before = n.trust;
go("respond", 2);
assert.equal(n.trust, before);
tick(c, 1);
go("enter", 1);
assert(attending(c.world, c.state, t));
const quantity = stock(c.state, t)[0];
for (let j = 0; j < quantity; j++) go("buy", 0);
const money = c.state.hero.gold;
go("buy", 0);
assert.equal(c.state.hero.gold, money);
const trader = vendor(t);
assert.equal(locationOf(c.world, c.state, t, trader).room, 1);
c.state.cargo = { from: t.links[0], to: 0, pay: 4, due: 12 };
freight(c, "deliver");
assert.equal(stock(c.state, t)[0], 3);
assert.equal(
  locationOf(c.world, c.state, t, trader).task,
  "Clasifica la entrega",
);
tick(c, 1);
assert.equal(locationOf(c.world, c.state, t, trader).room, 0);
go("rest");
tick(c, 2);
assert(!attending(c.world, c.state, t));
const closed = c.state.hero.gold;
go("buy", 0);
assert.equal(c.state.hero.gold, closed);
const bad = JSON.parse(serialized);
bad.state.chat.i = 99;
assert.throws(() => check(bad));
console.log("Horarios, diálogo, memoria, mercado y entregas OK");
