import { populate } from "./society.js";
export const settings = {
  size: ["Tamaño", ["9", "16", "25"]],
  theme: ["Ambientación", ["Frontera", "Fantasía oscura", "Edad de vapor"]],
  magic: ["Magia", ["Nula", "Escasa", "Abundante"]],
  danger: ["Hostilidad", ["Media", "Baja", "Alta"]],
  density: ["Habitantes por localidad", ["2", "1", "4"]],
  tech: ["Tecnología", ["Artesanal", "Industrial"]],
  politics: ["Organización política", ["Reinos", "Ciudades libres", "Imperio"]],
  difficulty: ["Dificultad", ["Normal", "Fácil", "Difícil"]],
  pace: ["Ritmo narrativo", ["Pausado", "Breve"]],
  death: ["Muerte", ["Checkpoint", "Permanente"]],
  years: ["Historia previa en años", ["10", "0", "30", "100"]],
};
export function picker(seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return (list) => {
    h = (Math.imul(1664525, h) + 1013904223) >>> 0;
    return list[Math.floor((h / 4294967296) * list.length)];
  };
}
const terrain = [
  ["Bosque", "madera", "Leñador", 2, "húmedo"],
  ["Sierra", "hierro", "Minera", 4, "frío"],
  ["Vega", "trigo", "Agricultora", 1, "templado"],
  ["Costa", "sal", "Pescador", 2, "marítimo"],
  ["Estepa", "lana", "Pastora", 3, "seco"],
];
export function generate(seed, options) {
  const pick = picker("v1:" + options.theme + ":" + seed),
    side = Math.sqrt(+options.size);
  const name = () =>
    pick(["Val", "Nar", "Is", "Ar", "Vel", "Or", "Ca", "Bre", "Sol", "Eir"]) +
    pick([
      "ora",
      "in",
      "anda",
      "iel",
      "mar",
      "ea",
      "una",
      "avia",
      "or",
      "eria",
    ]);
  const world = {
    version: 1,
    seed,
    settings: options,
    name: name(),
    towns: [],
    history: [],
  };
  const realms = Array.from({ length: side }, name);
  for (let id = 0; id < options.size; id++) {
    const col = id % side,
      row = Math.floor(id / side);
    const [land, resource, trade, cost, climate] = pick(terrain);
    let title = name();
    if (world.towns.some((t) => t.name === title)) title += " " + (id + 1);
    const realm =
      options.politics === "Imperio"
        ? realms[0]
        : options.politics === "Reinos"
          ? realms[col]
          : title;
    const t = {
      id,
      name: title,
      land,
      resource,
      trade,
      cost,
      climate,
      realm,
      culture: realm + " · " + land,
      faith: pick(["Culto solar", "Ancestros", "La Marea"]),
      price: cost + 1,
      magic:
        options.magic === "Abundante" ||
        (options.magic === "Escasa" && id % 5 === 0),
      x: 10 + Math.round((80 * col) / (side - 1)) + pick([-3, 0, 3]),
      y: 10 + Math.round((80 * row) / (side - 1)) + pick([-3, 0, 3]),
      links: [],
      people: [],
    };
    const candidates = [...(col ? [id - 1] : []), ...(row ? [id - side] : [])];
    if (candidates.length === 2 && pick([true, false]))
      candidates.splice(pick([0, 1]), 1);
    for (const other of candidates) {
      t.links.push(other);
      world.towns[other].links.push(id);
    }
    world.towns.push(t);
  }
  populate(world, pick);
  return world;
}
