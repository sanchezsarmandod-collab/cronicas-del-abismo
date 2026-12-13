const tavern = "Taberna del Cuervo Ciego";
const near = (n) => n.place === g.location || n.place === "Contigo";
const person = (id) => g.people.find((n) => n.id === id);
const plans = {
  elira: [
    [0, tavern, "Descansa"],
    [7, "Calle", "Busca testigos"],
    [18, tavern, "Escucha rumores"],
    [22, "Calle", "Sigue las huellas"],
    [23, tavern, "Ordena sus pistas"],
  ],
  stranger: [
    [0, "Calle", "Vigila el distrito"],
    [9, tavern, "Escucha a los viajeros"],
    [11, "Calle", "Recorre el mercado"],
    [21, tavern, "Observa las mesas"],
    [22, "Calle", "Borra su rastro"],
  ],
  bram: [
    [0, tavern, "Cuadra las cuentas"],
    [6, tavern, "Amasa pan"],
    [12, tavern, "Sirve comidas"],
    [22, tavern, "Recoge las mesas"],
  ],
  nocthar: [
    [0, "Contigo", "Sueña a ratos"],
    [7, "Contigo", "Explora olores"],
    [19, "Contigo", "Vigila tu espalda"],
    [22, "Contigo", "Escucha tras la puerta"],
  ],
};
function routine(n, minutes = g.elapsed) {
  const hour = Math.floor((1307 + minutes) / 60) % 24;
  if (n.id === "elira" && hour === 22 && n.trail === false)
    return [22, tavern, "Pregunta a los clientes"];
  return plans[n.id].filter((row) => row[0] <= hour).pop();
}
// La decisión de las 22 depende únicamente de lo que Elira vio antes de salir.
function investigate() {
  const scout = person("elira");
  const witnessed = scout.place === person("stranger").place;
  scout.trail = witnessed;
  if (witnessed)
    scout.notes.push("Vi al encapuchado antes del cambio de turno.");
  else scout.notes.push("Sin rastro. Preguntaré a los clientes.");
}
function remember(n, event) {
  n.mem.push(time() + " · " + event);
}
function voice(n) {
  const met = n.mem.includes("Diego se presentó por su nombre.");
  const lines = {
    elira: [
      n.trail && routine(n)[0] === 23
        ? "Lo seguí hasta la esquina. ¿Viste qué camino tomó?"
        : met
          ? "Diego, ¿has visto quién guarda la puerta?"
          : "¿También tú has oído pisadas?",
      n.trust >= 20
        ? "Te confiaría mi espalda. ¿Vienes a buscar pistas?"
        : "Antes de hablar, dime quién te envía.",
    ],
    bram: [
      n.served ? "¿Te ha sentado bien el guiso?" : "¿Te sirvo algo caliente?",
      routine(n)[2] === "Amasa pan"
        ? "El pan estará listo al alba. ¿Te guardo uno?"
        : "¿Has oído cuánto cuesta ya el grano?",
    ],
    stranger: [
      "¿Quién te habló de este lugar?",
      "No me sigas. Hay ojos en cada esquina.",
    ],
    nocthar: [
      near(person("stranger"))
        ? "Ese de la capa no deja de mirar. ¿Lo ves?"
        : "¿Siempre llueve así entre humanos?",
      g.hunger > 40
        ? "Tu estómago va a delatarnos."
        : "¿Me dejas vigilar mientras descansas?",
    ],
  };
  const line = lines[n.id][n.lines % 2];
  n.lines++;
  n.lastTalk = g.elapsed;
  log(
    n.name + (n.id === "nocthar" ? " · telepatía" : "") + " — " + line,
    "npc",
  );
  remember(n, line);
}
function simulate(before) {
  // Procesar también los cambios de turno atravesados al dormir.
  for (let t = before + 60 - ((1307 + before) % 60); t <= g.elapsed; t += 60) {
    if (Math.floor((1307 + t) / 60) % 24 === 22) investigate();
    for (const n of g.people) {
      const [hour, place, task] = routine(n, t);
      if (hour !== Math.floor((1307 + t) / 60) % 24) continue;
      if (
        n.place !== place &&
        g.elapsed - before <= 60 &&
        (near(n) || place === g.location)
      )
        log(n.name + (place === g.location ? " llega." : " se marcha."));
      n.place = place;
      n.progress++;
      n.notes.push(
        "Día " +
          (17 + Math.floor((1307 + t) / 1440)) +
          " · " +
          hour +
          ":00 · " +
          task,
      );
      n.notes = n.notes.slice(-6);
    }
  }
  if (g.elapsed - before > 60 || g.combat || g.elapsed - g.lastEvent < 5)
    return;
  const available = g.people.filter(
    (n) =>
      near(n) && g.elapsed - n.lastTalk >= 15 && routine(n)[2] !== "Descansa",
  );
  available.sort((a, b) => a.lastTalk - b.lastTalk || b.progress - a.progress);
  if (available.length) {
    voice(available[0]);
    g.lastEvent = g.elapsed;
  }
}
function talk(n, text) {
  if (!near(n)) {
    log("No está aquí.", "system");
    return;
  }
  remember(n, text);
  n.familiarity = Math.min(100, n.familiarity + 1);
  if (n.id === "elira") {
    const ok = roll(
      5,
      n.traits.includes("Desconfiada") && n.trust < 20 ? 14 : 12,
      "Persuasión",
    );
    n.trust = Math.min(100, n.trust + (ok ? 5 : 1));
    log(
      ok
        ? "Elira — Puedes confiar en que no trabajo para la Orden. Al menos por ahora."
        : "Elira — No suelo contar mis asuntos a desconocidos.",
      "npc",
    );
  } else voice(n);
  n.lastTalk = g.lastEvent = g.elapsed;
  advance(2);
}
