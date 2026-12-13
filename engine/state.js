import { greeting } from "./scene.js";
import { createHero } from "./character.js";
import { intro } from "./narrative.js";
export function snapshot(world, state) {
  return structuredClone({ state, people: world.towns.map((t) => t.people) });
}
export function begin(world, data) {
  const place = Number(data.start),
    town = world.towns[place];
  const hero = createHero(data, town);
  const state = {
    hero,
    place,
    hours: 0,
    log: [intro(hero, town), greeting(town)],
    opening: true,
    speaker: 0,
    dead: false,
  };
  return { schema: 3, world, state, checkpoint: snapshot(world, state) };
}
