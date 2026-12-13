import { basics } from "./rpg.js";
import { settings } from "./world.js";
const valid = (ok) => {
  if (!ok) throw Error("Partida dañada o versión incompatible");
};
const integer = (n) => Number.isSafeInteger(n) && n >= 0;
const strings = (a) =>
  Array.isArray(a) && a.every((v) => typeof v === "string");
export function check(data) {
  if (data.schema === 1) return migrate(data);
  valid(data.schema === 3 && data.world.version === 1);
  const { towns, settings: o, seed, history } = data.world;
  valid(
    typeof seed === "string" &&
      strings(history) &&
      Object.entries(settings).every(([k, [, list]]) => list.includes(o[k])),
  );
  valid(Array.isArray(towns) && towns.length === Number(o.size));
  towns.forEach((t, i) => {
    valid(
      t.id === i &&
        [t.x, t.y, t.cost, t.price].every(integer) &&
        Array.isArray(t.links) &&
        t.links.every(
          (j) => integer(j) && j !== i && towns[j].links.includes(i),
        ),
    );
    valid(
      Array.isArray(t.people) &&
        t.people.length === +o.density &&
        t.people.every((n) => strings(n.mem) && Number.isFinite(n.trust)),
    );
  });
  const seen = new Set([0]);
  for (const id of seen) for (const j of towns[id].links) seen.add(j);
  valid(seen.size === towns.length);
  valid(
    Array.isArray(data.checkpoint.people) &&
      data.checkpoint.people.length === towns.length &&
      data.checkpoint.people.every(
        (group, i) =>
          Array.isArray(group) &&
          group.length === +o.density &&
          group.every(
            (n, j) =>
              n.id === towns[i].people[j].id &&
              strings(n.mem) &&
              Number.isFinite(n.trust),
          ),
      ),
  );
  for (const s of [data.state, data.checkpoint.state]) {
    const h = s.hero;
    const town = towns[s.place];
    for (const [k, v] of Object.entries(basics)) {
      h[k] ??= v;
      valid(typeof v === "boolean" ? typeof h[k] === "boolean" : integer(h[k]));
    }
    valid(
      h.integrity <= 6 &&
        (!h.cloak || h.integrity > 0) &&
        h.level >= 1 &&
        h.level <= 100000 &&
        h.xp < 30 * h.level &&
        h.hunger <= 100 &&
        h.fatigue <= 100 &&
        h.mana <= 12 &&
        (!h.cloak || h.items.includes("Capa")),
    );
    if (s.chat)
      valid(
        (!s.chat.used ||
          (Array.isArray(s.chat.used) &&
            s.chat.used.every((v) => integer(v) && v < 4))) &&
          integer(s.chat.i) &&
          town.people[s.chat.i] &&
          s.speaker === s.chat.i &&
          !s.event &&
          !s.dead &&
          !s.wild &&
          !s.trip &&
          !s.battle,
      );
    if (s.markets)
      valid(
        typeof s.markets === "object" &&
          Object.values(s.markets).every(
            (a) => Array.isArray(a) && a.length === 3 && a.every(integer),
          ),
      );
    if (s.room !== undefined) valid([0, 1].includes(s.room));
    for (const k of ["homes", "stalls"])
      if (s[k])
        valid(Array.isArray(s[k]) && s[k].every((i) => integer(i) && towns[i]));
    if (s.news) valid(strings(s.news));
    if (s.regions)
      valid(
        typeof s.regions === "object" &&
          Object.values(s.regions).every((r) =>
            [r.risk, r.shortage, r.patrol].every(integer),
          ),
      );
    if (s.battle)
      valid(
        !s.dead &&
          !s.trip &&
          !s.event &&
          !s.wild &&
          [1, 2, 3].includes(s.battle.range) &&
          (s.battle.ward === undefined || [0, 1, 2].includes(s.battle.ward)) &&
          (s.battle.assisted === undefined ||
            typeof s.battle.assisted === "boolean") &&
          integer(s.battle.turn) &&
          integer(s.battle.hp) &&
          s.battle.hp > 0,
      );
    for (const n of towns.flatMap((t) => t.people))
      if (n.bonds)
        valid(
          typeof n.bonds === "object" &&
            Object.values(n.bonds).every(Number.isSafeInteger),
        );

    if (s.cargo) {
      const { to, from, due, pay } = s.cargo;
      valid(
        integer(from) &&
          integer(to) &&
          towns[from].links.includes(to) &&
          integer(due) &&
          integer(pay),
      );
    }
    if (s.trip) {
      const j = s.trip;
      valid(
        integer(j.to) &&
          (j.to === s.place || town.links.includes(j.to)) &&
          integer(j.done) &&
          integer(j.hours) &&
          j.done < j.hours &&
          typeof j.name === "string",
      );
    }
    if (s.event) {
      const e = s.event;
      valid(
        integer(e.index) &&
          town.people[e.index] &&
          integer(e.duration) &&
          e.duration <= 3 &&
          integer(e.reward) &&
          typeof e.text === "string",
      );
    }
    if (s.shifts) valid(Object.values(s.shifts).every(Number.isSafeInteger));
    if (s.building != null)
      valid(Number.isInteger(s.building) && s.building >= -1 && s.building < 6);

    valid(
      integer(s.place) &&
        towns[s.place] &&
        strings(s.log) &&
        integer(s.hours) &&
        typeof s.dead === "boolean",
    );
    valid(
      typeof h.name === "string" &&
        strings(h.items) &&
        integer(h.gold) &&
        Number.isFinite(h.hp) &&
        integer(h.max) &&
        integer(+h.wit) &&
        integer(+h.birth) &&
        towns[+h.birth] &&
        integer(+h.start) &&
        towns[+h.start],
    );
  }
  for (const n of [
    ...towns.flatMap((t) => t.people),
    ...data.checkpoint.people.flat(),
  ]) {
    if (n.personal) valid(strings(n.personal));
    if (n.social)
      valid(
        typeof n.social === "object" && Object.values(n.social).every(integer),
      );
    for (const k of [
      "lastChat",
      "deliveryDay",
      "deliveryHour",
      "favorDay",
      "spokeDay",
    ])
      if (n[k] !== undefined) valid(integer(n[k]));
  }
  return data;
}
export function read(key) {
  return check(JSON.parse(localStorage.getItem(key)));
}
export function list() {
  const keys = Object.keys(localStorage).filter(
    (k) => k === originalKey || /^cda:(classic|world):[a-f0-9-]{36}$/.test(k),
  );
  return keys.map((key) => {
    try {
      const c = read(key);
      return {
        key,
        title:
          c.schema === 1
            ? "Aethrion · " + c.s.player.name
            : c.world.name + " · " + c.state.hero.name,
        detail:
          c.schema === 1
            ? "Turno " + c.s.turn + " · " + c.location
            : "Semilla " + c.world.seed + " · " + c.state.hours + " h",
      };
    } catch {
      return { key, title: "Partida ilegible · copia disponible", bad: true };
    }
  });
}
export function write(key, c) {
  localStorage.setItem(key, JSON.stringify(c));
  localStorage.setItem("cda:last", key);
}
export function insert(data) {
  const file = data.format === "classic-backup" ? data : { game: data };
  const game = check(file.game),
    id = crypto.randomUUID();
  const key = game.schema === 1 ? classicKey(id) : "cda:world:" + id;
  if (file.checkpoint) {
    valid(game.schema === 1);
    localStorage.setItem(
      key + "-checkpoint",
      JSON.stringify(migrate(file.checkpoint)),
    );
  }
  write(key, game);
  return key;
}
export function download(key) {
  let raw = localStorage.getItem(key);
  const cp = localStorage.getItem(key + "-checkpoint");
  if (cp)
    try {
      raw = JSON.stringify({
        format: "classic-backup",
        game: JSON.parse(raw),
        checkpoint: JSON.parse(cp),
      });
    } catch {}
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([raw], { type: "application/json" }));
  a.download = "Cronicas-" + key.replaceAll(":", "-") + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
