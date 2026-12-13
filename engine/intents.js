import { district } from "./lands.js";
const normalize = (v) =>
  v
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
export function interpret(c, text) {
  const { world: w, state: s } = c,
    t = w.towns[s.place],
    q = normalize(text);
  if (s.dead || s.trip || s.event || s.battle || !q) return;
  if (s.chat) {
    const reply = [
      "como estas",
      "que se cuenta",
      "compartir pan",
      "pedir un favor",
      "despedirme",
      "exigir explicaciones",
    ].indexOf(q.replace(/[¿?¡!]/g, ""));
    if (reply >= 0 && !s.chat.used?.includes(reply)) return "respond:" + reply;
  }
  if (s.opening) {
    if (/^(busco trabajo|quiero trabajar|trabajo)$/.test(q)) return "reply:0";
    if (/^(necesito alojamiento|alojamiento|busco posada)$/.test(q))
      return "reply:1";
    if (/^(solo estoy de paso|de paso)$/.test(q)) return "reply:2";
  }
  if (s.wild)
    return (
      {
        explorar: "explore",
        regresar: "trail",
        volver: "trail",
        esperar: "wait",
      }[q] || null
    );
  if (/^(trabajar|trabajo|busco trabajo)$/.test(q)) return "work";
  if (/^(esperar|espero)$/.test(q)) return "wait";
  if (
    /^(descansar|dormir|duermo)$/.test(q) &&
    (s.hero.gold >= 2 || s.homes?.includes(t.id))
  )
    return "rest";
  if (/^(salir|salgo)$/.test(q)) return "enter:-1";
  if (/^(viajar a |ir a |voy a |entrar en |entro en )/.test(q)) {
    const dest = q.replace(
      /^(viajar a |ir a |voy a |entrar en |entro en )(el |la )?/,
      "",
    );
    if (!dest) return;
    const site = district(w, t);
    const options = [
      ...t.links.map((i) => [w.towns[i].name, "go:" + i]),
      ...site.names.map((n, i) => [n, "enter:" + i]),
      [site.name, "trail"],
    ];
    const matches = options.filter(([name]) =>
      normalize(name).startsWith(dest),
    );
    if (matches.length === 1) return matches[0][1];
  }
  if (/^(hablar|hablo) con /.test(q)) {
    const name = q.split(" con ")[1];
    const matches = t.people.filter((n) => normalize(n.name).startsWith(name));
    if (name && matches.length === 1)
      return "talk:" + t.people.indexOf(matches[0]);
  }
}
