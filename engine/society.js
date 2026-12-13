export function populate(world, pick) {
  const { towns, settings } = world;
  for (const t of towns) {
    const family =
      pick(["Río", "Arce", "Luna", "Risco", "Sauce", "Junco"]) +
      " de " +
      t.name;
    for (let j = 0; j < +settings.density; j++) {
      const id = t.id + "-" + j;
      const name =
        pick([
          "Lúa",
          "Arin",
          "Enna",
          "Orun",
          "Miro",
          "Aila",
          "Ulo",
          "Sira",
          "Vera",
          "Ivo",
        ]) +
        " " +
        family;
      t.people.push({
        id,
        name,
        job: j
          ? pick(["Mercader", "Tejedora", "Curandero", "Cartógrafa"])
          : t.trade,
        trust: 0,
        kin: j ? t.people[0].id : null,
        mem: [],
        rival: null,
      });
    }
  }
  for (let year = 1; year <= settings.years; year++) {
    const a = pick(towns),
      b = towns[pick(a.links)],
      ally = pick([true, false]);
    const one = pick(a.people),
      two = pick(b.people);
    const event = ally
      ? a.name +
        " y " +
        b.name +
        " pactaron el intercambio de " +
        a.resource +
        " por " +
        b.resource +
        "."
      : a.name + " y " + b.name + " disputaron el paso de " + a.resource + ".";
    const record = "Año " + year + " · " + event;
    world.history.push(record);
    a.price = Math.max(1, a.price + (ally ? -1 : 1));
    b.price = Math.max(1, b.price + (ally ? -1 : 1));
    one.mem.push(record);
    two.mem.push(record);
    if (!ally) {
      one.rival = two.id;
      two.rival = one.id;
    }
  }
}
export function converse(n, hero) {
  const line = n.mem.at(-1) || "Aquí vivimos del trabajo de cada día.";
  n.trust += hero.trait === "Afable" ? 2 : 1;
  n.mem.push("Hablé con " + hero.name + ". Confianza " + n.trust + ".");
  return n.name + " — " + line;
}
