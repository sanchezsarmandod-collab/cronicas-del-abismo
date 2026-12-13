    const initial = {
      world: {
        name: "Aethrion",
        calendar: { year: 847, month: "Ceniza", day: 17, hour: 21, minute: 47 },
        regions: [
          {
            name: "Valdren",
            position: "centro",
            description: "Monarquía humana; capital Vareth; sucesión incierta.",
          },
          {
            name: "Eiraveth",
            position: "oeste",
            description:
              "Bosques antiguos y comunidades élficas; fronteras restringidas.",
          },
          {
            name: "Khar-Dûm",
            position: "norte",
            description: "Ciudades fortificadas, clanes y minas de montaña.",
          },
          {
            name: "Liga de las Nueve Ciudades",
            position: "este",
            description: "Puertos mercantiles y repúblicas rivales.",
          },
          {
            name: "Tierras de Nhal",
            position: "sur",
            description: "Ruinas, caravanas y anomalías arcanas.",
          },
        ],
        location: {
          region: "Valdren",
          city: "Vareth",
          district: "Distrito antiguo",
          site: "Taberna del Cuervo Ciego",
          weather: "lluvia intensa",
        },
        public_factions: [
          "Corona de Valdren",
          "Orden del Sol Blanco",
          "Círculo de los Nueve",
          "Liga Mercante",
          "Mano de Ceniza",
        ],
        public_rumors: [
          "El rey Aldren IV lleva semanas sin aparecer en público.",
          "Han aumentado las inspecciones de viajeros en Vareth.",
          "Se discute un alza del precio del grano.",
        ],
      },
      player: {
        name: "Diego",
        age: 19,
        race: "Humano",
        class: "Hechicero del Vacío Primordial",
        level: 1,
        xp: 0,
        next_xp: 300,
        attributes: {
          Fuerza: 8,
          Destreza: 13,
          Constitución: 12,
          Inteligencia: 16,
          Sabiduría: 14,
          Carisma: 17,
          Percepción: 14,
          Voluntad: 16,
          Suerte: 10,
        },
        hp: 24,
        hp_max: 24,
        mana: 40,
        mana_max: 40,
        stamina: 30,
        stamina_max: 30,
        defense: 12,
        gold: 50,
        conditions: [],
        seals_open: 0,
        seals_total: 7,
        proficiencies: [
          "arcana",
          "investigacion",
          "persuasion",
          "ataques de hechizo",
          "daga",
        ],
        spells: [
          {
            name: "Descarga del vacío",
            mana: 5,
            damage: "1d10+3",
            range_m: 18,
            action: "attack",
          },
          {
            name: "Escudo arcano",
            mana: 8,
            effect: "+3 defense",
            duration_rounds: 2,
            action: "action",
          },
          {
            name: "Vínculo abisal",
            mana: 10,
            effect:
              "minor shadow summons, HP 6 defense 11 attack +3 damage 1d4, acts after Diego",
            duration_rounds: 3,
            action: "action",
          },
          {
            name: "Mano espectral",
            mana: 2,
            range_m: 9,
            max_kg: 2,
            duration: "1 min",
          },
          {
            name: "Ojos del Origen",
            mana: 4,
            effect: "examine magical traces; check if uncertain",
            range_m: 9,
          },
          {
            name: "Chispa umbría",
            mana: 0,
            damage: "1d4",
            range_m: 12,
            action: "attack",
          },
        ],
        inventory: [
          { name: "Bastón de madera negra", qty: 1 },
          { name: "Túnica de viajero", qty: 1 },
          { name: "Grimorio deteriorado", qty: 1 },
          { name: "Daga de hierro", qty: 1 },
          { name: "Poción de curación", qty: 2 },
          { name: "Poción de maná", qty: 1 },
          { name: "Amuleto de familia adoptiva", qty: 1 },
          { name: "Mochila de cuero", qty: 1 },
          { name: "Ración diaria", qty: 3 },
          { name: "Agua para un día", qty: 1 },
          { name: "Manta", qty: 1 },
        ],
        equipment: ["Bastón de madera negra", "Túnica de viajero"],
        known_backstory:
          "Eclipse de tres días; dinastía anterior a los reinos; familia adoptiva asesinada por la Orden del Sol Blanco; siete sellos cerrados; pacto de almas con Nocthar.",
      },
      companion: {
        name: "Nocthar",
        species: "Dragón abisal primordial",
        form: "juvenil",
        level: 1,
        hp: 16,
        hp_max: 16,
        energy: 20,
        energy_max: 20,
        defense: 13,
        movement_m: 9,
        attacks: [
          { name: "mordisco", bonus: 3, damage: "1d4+1" },
          {
            name: "aliento de sombra",
            energy: 4,
            bonus: 4,
            damage: "1d6",
            range_m: 6,
          },
        ],
        communication: "telepatia privada",
        bond: "pacto de almas",
        personality: [
          "orgulloso",
          "sarcastico",
          "territorial",
          "curioso",
          "desconfia de sacerdotes",
        ],
      },
      journal: [
        {
          time: "847 Ceniza 17 21:47",
          entry:
            "Llegada a la taberna del Cuervo Ciego. Elira se acerca y pregunta si Diego es el hechicero; un hombre con capa mojada entra.",
        },
      ],
      quests: [],
      known_npcs: [
        {
          name: "Elira",
          known:
            "Desconocida que aborda a Diego en la taberna; dice que tres hombres preguntan por él.",
        },
        { name: "Bram", known: "Tabernero del Cuervo Ciego; conoce a Elira." },
      ],
      dice_log: [],
      turn: 0,
      scene:
        "Elira se sienta, coloca una bolsa de cuero en la mesa y advierte de un hombre que acaba de entrar; Nocthar permanece bajo la capa de Diego.",
    };
    const clone = (x) => JSON.parse(JSON.stringify(x));

    const people = [
      {
        id: "elira",
        name: "Elira Voss",
        age: 25,
        job: "Exploradora",
        traits: ["Ambiciosa", "Valiente", "Desconfiada"],
        trust: 15,
        affection: 0,
        respect: 10,
        goal: "Investigar a los desconocidos",
        place: "Taberna del Cuervo Ciego",
        mem: [],
        family: [],
      },
      {
        id: "bram",
        name: "Bram",
        age: 48,
        job: "Tabernero",
        traits: ["Pragmático", "Trabajador", "Hospitalario"],
        trust: 10,
        affection: 0,
        respect: 5,
        goal: "Mantener su negocio",
        place: "Taberna del Cuervo Ciego",
        mem: [],
        family: [],
      },
      {
        id: "nocthar",
        name: "Nocthar",
        age: null,
        job: "Dragón abisal",
        traits: ["Orgulloso", "Sarcástico", "Curioso"],
        trust: 75,
        affection: 45,
        respect: 30,
        goal: "Proteger el pacto",
        place: "Contigo",
        mem: [],
        family: [],
      },
      {
        id: "stranger",
        name: "Hombre encapuchado",
        age: null,
        job: "Desconocido",
        traits: ["Reservado"],
        trust: 0,
        affection: 0,
        respect: 0,
        goal: "Buscar información",
        place: "Taberna del Cuervo Ciego",
        mem: [],
        family: [],
      },
    ];
    function fresh() {
      return {
        schema: 1,
        s: clone(initial),
        people: clone(people),
        elapsed: 0,
        log: [
          {
            type: "story",
            text: "La lluvia golpea las ventanas del Cuervo Ciego. Elira deja una bolsa de cuero sobre tu mesa. Un hombre encapuchado acaba de entrar.",
          },
          {
            type: "npc",
            text: "Elira — Bueno, desconocido. ¿Tienes nombre o también es un secreto?",
          },
        ],
        family: [],
        properties: [],
        hunger: 0,
        fatigue: 0,
        market: 2,
        politics: 0,
        combat: null,
        selected: "elira",
        location: "Taberna del Cuervo Ciego",
        lastEvent: 0,
      };
    }
function migrate(z) {
  const check = (ok) => {
    if (!ok) throw Error("Partida incompatible");
  };
  const strings = (a) =>
    Array.isArray(a) && a.every((x) => typeof x === "string");
  const nums = (obj, keys) => keys.every((k) => Number.isFinite(obj[k]));
  check(
    z.schema === 1 &&
      nums(z, [
        "elapsed",
        "market",
        "politics",
        "lastEvent",
        "hunger",
        "fatigue",
      ]) &&
      Number.isSafeInteger(z.elapsed) &&
      z.elapsed >= 0,
  );
  check(typeof z.location === "string" && typeof z.selected === "string");
  const { player: d, world: w } = z.s;
  check(
    nums(z.s, ["turn"]) &&
      Array.isArray(z.s.dice_log) &&
      nums(
        d,
        Object.keys(initial.player).filter(
          (k) => typeof initial.player[k] === "number",
        ),
      ),
  );
  check(
    nums(d.attributes, Object.keys(d.attributes)) &&
      strings(d.equipment) &&
      strings(w.public_rumors) &&
      Array.isArray(w.regions) &&
      w.regions.every((r) => r?.name),
  );
  check(
    Array.isArray(d.inventory) &&
      d.inventory.every(
        (i) =>
          typeof i.name === "string" &&
          Number.isSafeInteger(i.qty) &&
          i.qty >= 0,
      ),
  );
  check(
    Array.isArray(d.spells) && d.spells.every((i) => Number.isFinite(i.mana)),
  );
  check(
    Array.isArray(z.log) &&
      z.log.every(
        (x) => typeof x.text === "string" && typeof x.type === "string",
      ),
  );
  check(
    d.level >= 1 &&
      d.next_xp > 0 &&
      d.hp_max > 0 &&
      Number.isSafeInteger(d.xp) &&
      d.xp < 1000000000,
  );
  check(!z.combat || nums(z.combat, ["hp", "dist", "round", "shield"]));
  check(Array.isArray(z.people) && z.people.length === people.length);
  for (const base of people) {
    const n = z.people.find((x) => x.id === base.id);
    check(
      n &&
        typeof n.name === "string" &&
        typeof n.place === "string" &&
        strings(n.traits) &&
        strings(n.mem) &&
        strings(n.family) &&
        nums(n, ["trust", "respect", "affection"]),
    );
    for (const [k, v] of Object.entries({
      progress: 0,
      notes: [],
      lines: 0,
      lastTalk: -15,
      familiarity: 0,
      served: false,
    }))
      n[k] ??= v;
    check(
      strings(n.notes) &&
        nums(n, ["progress", "lines", "lastTalk", "familiarity"]),
    );
  }
  return z;
}

const originalKey="cda-local-alpha-1";
const classicKey=id=>id==="original"?originalKey:"cda:classic:"+id;
