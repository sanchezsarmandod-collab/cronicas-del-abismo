import assert from "node:assert/strict";
import { begin } from "./engine/state.js";
import { generate, settings } from "./engine/world.js";
import { fields } from "./engine/character.js";
import { act } from "./engine/rules.js";
import { check } from "./engine/storage.js";
const defaults = (obj) =>
  Object.fromEntries(
    Object.entries(obj).map(([k, [, v]]) => [k, Array.isArray(v) ? v[0] : v]),
  );
let c = begin(generate("arena", { ...defaults(settings), magic: "Escasa" }), {
  ...defaults(fields),
  gold: 100,
  companion: "Nube",
  start: "0",
  birth: "0",
});
const turn = (action, ...rolls) => act(c, action, 0, () => rolls.shift() ?? 20);
const s = c.state,
  h = s.hero;
s.building = 3;
s.room = 0;
turn("reinforce");
assert(h.reinforced);
h.cloak = true;
h.integrity = 1;
h.hp = 8;
turn("challenge", 1, 20);
assert.equal(s.battle.range, 2);
turn("step");
assert.equal(h.integrity, 0);
assert(h.wound && !h.cloak);
turn("aid", 1);
assert(!h.wound && h.hp === 11);
turn("aid");
assert.equal(s.battle.turn, 2);
turn("cover");
assert.equal(s.battle.range, 2);
turn("guard");
assert.equal(s.battle.hp, 10);
turn("leave");
turn("mend");
assert.equal(h.integrity, 6);
h.learned = true;
h.mana = 12;
h.practice = 2;
turn("challenge");
turn("spark", 1);
assert.equal(h.practice, 3);
turn("ward");
assert.equal(h.mana, 5);
const hp = h.hp;
turn("strike", 1, 20);
assert.equal(h.hp, hp);
assert.equal(s.battle.ward, 0);
assert.deepEqual(check(JSON.parse(JSON.stringify(c))), c);
const legacy = structuredClone(c);
for (const state of [legacy.state, legacy.checkpoint.state]) {
  for (const key of ["integrity", "reinforced", "wound", "practice"])
    delete state.hero[key];
}
delete legacy.state.battle.ward;
check(legacy);
assert.equal(legacy.state.hero.integrity, 6);
assert.equal(legacy.state.battle.turn, 3);
console.log("Iniciativa, compañero, capa, heridas, magia y migración OK");
