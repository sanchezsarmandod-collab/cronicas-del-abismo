import assert from "node:assert/strict";
import { settings, generate } from "./engine/world.js";
import { begin } from "./engine/state.js";
import { act } from "./engine/rules.js";
import { fields } from "./engine/character.js";
import { check } from "./engine/storage.js";
const defaults = (obj) =>
  Object.fromEntries(
    Object.entries(obj).map(([k, [, v]]) => [k, Array.isArray(v) ? v[0] : v]),
  );
for (const size of settings.size[1])
  for (let i = 0; i < 40; i++) {
    const options = {
      ...defaults(settings),
      size,
      years: String(i % 2 ? 0 : 100),
    };
    const w = generate(String(i), options);
    assert.deepEqual(w, generate(String(i), options));
    assert.equal(w.towns.length, +size);
    assert.equal(w.history.length, +options.years);
    const game = begin(w, { ...defaults(fields), birth: "0", start: "0" });
    check(game);
    const route = w.towns[0].links[0];
    act(game, "go", -1);
    assert.equal(game.state.hours, 0);
    act(game, "go", route, () => 20);
    assert.equal(game.state.place, 0);
    assert(game.state.trip.done > 0);
    check(game);
    act(game, "march", 0, () => 20);
    assert.equal(game.state.place, route);
    act(game, "work", 0, () => 20);
    act(game, "rest");
    const copy = structuredClone(game.state);
    const people = structuredClone(w.towns[route].people);
    while(game.state.hours%24<6||game.state.hours%24>=21)act(game,"wait",0,()=>20)
    act(game, "talk", 0);
    assert(game.state.chat)
    act(game,"respond",0)
    assert(w.towns[route].people[0].personal.length)
    assert.notDeepEqual(w.towns[route].people, people);
    game.state.hero.hp = 1;
    act(game, "go", 0, () => 20);
    act(game, "march", 0, () => 1);
    copy.log.push("Has muerto. Regresas al último descanso.");
    assert.deepEqual(game.state, copy);
    assert.deepEqual(w.towns[route].people, people);
    act(game, "trail", 0, () => 1);
    assert(game.state.event);
    check(JSON.parse(JSON.stringify(game)));
    const money = game.state.hero.gold;
    act(game, "help");
    assert(game.state.hero.gold > money);
    act(game, "march", 0, () => 20);
    assert(game.state.wild);
    act(game, "explore", 0, () => 20);
    act(game, "trail", 0, () => 1);
    act(game, "pass");
    act(game, "march", 0, () => 20);
    assert(!game.state.wild);
    options.death = "Permanente";
    game.state.hero.hp = 1;
    act(game, "go", 0, () => 20);
    act(game, "march", 0, () => 1);
    assert(game.state.dead);
  }
console.log("120 universos OK");

const game = begin(generate("trade", defaults(settings)), {
  ...defaults(fields),
  birth: "0",
  start: "0",
});
const [origin] = game.world.towns;
const dest = game.world.towns[origin.links[0]];
dest.resource = "algodón";
game.state.shifts = { [dest.id]: 2 };
act(game, "load");
check(game);
assert.equal(game.state.cargo.to, dest.id);
act(game, "go", dest.id, () => 20);
act(game, "march", 0, () => 20);
const expected = game.state.hero.gold + game.state.cargo.pay;
act(game, "deliver");
act(game, "deliver");
assert.equal(game.state.hero.gold, expected);
assert.equal(game.state.shifts[dest.id], 0);
console.log("Comercio OK");
