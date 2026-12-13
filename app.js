import { interpret } from "./engine/intents.js";
import { generate, settings, picker } from "./engine/world.js";
import { fields } from "./engine/character.js";
import { begin } from "./engine/state.js";
import { act } from "./engine/rules.js";
import * as db from "./engine/storage.js";
import {
  esc,
  button as b,
  rose,
  atlas,
  place,
  historyView,
  play,
} from "./engine/view.js";
const $ = (s) => document.querySelector(s),
  main = $("main"),
  file = $("[type=file]");
let tab = 0;
let key, campaign, world, selected, slots, last;
const show = (html) => {
  main.innerHTML = html;
  window.scrollTo(0, 0);
};
function notify(e) {
  $("#notice").textContent = e.message || String(e);
}
function home() {
  slots = db.list();
  last =
    slots.find((s) => !s.bad && s.key === localStorage.getItem("cda:last")) ||
    slots.find((s) => !s.bad);
  show(`<div class="split"><div class="hero">${rose}<small>ATLAS DE CAMPAÑAS</small><h1>Crónicas<br>del Abismo</h1><p>Elige un mundo. Vive una vida.</p></div>
 <section class="menu">${b("Nueva partida", "new", "primary")}${b("Continuar partida" + (last ? " · " + last.title : ""), "continue", "", !last).replace("<button", '<button id="continue"')}
 ${b("Administrar campañas · " + slots.length, "manage")}${b("Importar y exportar partidas", "manage")}${b("Configuración", "prefs")}${b("Mundos personalizados", "custom")}</section></div>`);
}
function manage() {
  slots = db.list();
  show(`<h2>Administrar campañas</h2><div class="row">${b("Importar JSON", "import", "primary")}${b("Nueva partida", "new")}</div>
 <p>La importación crea una copia independiente.</p>${slots.map((s, i) => `<article><small>ESPACIO ${i + 1} · ${esc(s.key.slice(-6))}</small><h3>${esc(s.title)}</h3>${esc(s.detail)}<div class="row">${b("Abrir", "open:" + i, "", s.bad)}${b("Exportar", "export:" + i)}${b("Duplicar", "copy:" + i, "", s.bad)}${b("Eliminar", "delete:" + i)}</div></article>`).join("")}`);
}
function open(k) {
  campaign = db.read(k);
  key = k;
  localStorage.setItem("cda:last", k);
  if (campaign.schema === 1) {
    location.href =
      "aethrion.html?slot=" +
      (k === originalKey ? "original" : k.split(":").pop());
    return;
  }
  selected = campaign.state.place;
  tab = 0;
  show(play(campaign, selected));
}
const randomSeed = () => crypto.randomUUID().slice(0, 8);
function options(values = {}, seed = randomSeed()) {
  show(`<small>01 / UNIVERSO</small><h2>Mundo personalizado</h2>
 <form id="world"><section class="grid"><label>Semilla reproducible<input name="seed" required maxlength="80" value="${esc(seed)}"></label>
 ${Object.entries(settings)
   .map(
     ([k, [label, items]]) =>
       `<label>${label}<select name="${k}">${items.map((v) => `<option ${values[k] === v ? "selected" : ""}>${v}</option>`).join("")}</select></label>`,
   )
   .join("")}</section>
 <p>La magia define el contexto del mundo. El sistema de hechizos sigue disponible en Aethrion.</p>
 <div class="row"><button class="primary">Generar mapa</button>${b("Todo al azar", "random")}</div></form>`);
}
function character() {
  const locations = world.towns
    .map((t) => `<option value="${t.id}">${esc(t.name)}</option>`)
    .join("");
  show(`<div class="builder"><small>02 / ${esc(world.settings.theme)} · SEMILLA ${esc(world.seed)}</small><h2>${esc(world.name)}</h2>
 <div class="pages">${["Inicio", "Identidad", "Oficio", "Trasfondo", "Equipo"].map((name, i) => b(name, "group:" + i, i === 0 ? "primary" : "")).join("")}</div>
 <div data-group="0"><div class="split">${atlas(world, 0)}<article id="place">${place(world.towns[0])}Selecciona tu inicio en el mapa.</article></div>
 ${b("Editar mundo", "edit")}</div>
 <form id="hero"><div class="row"><h2>Crea tu personaje</h2>${b("Personaje al azar", "roll")}</div>
 <section class="grid"><label data-group="0">Lugar de inicio<select name="start">${locations}</select></label><label data-group="0">Nacimiento<select name="birth">${locations}</select></label>
 ${Object.entries(fields)
   .map(
     ([k, [label, value]], idx) =>
       `<label hidden data-group="${idx < 6 ? 1 : idx < 12 ? 2 : idx < 18 ? 3 : 4}">${label}<input name="${k}" value="${esc(value)}" ${typeof value === "number" ? 'type="number" required min="' + (k === "age" ? 1 : 0) + '" max="' + (["wit", "strength"].includes(k) ? 20 : 9999) + '"' : 'maxlength="300" list="list-' + k + '"'} ${k === "name" ? "required" : ""}><datalist id="list-${k}">${fields[
         k
       ]
         .slice(1)
         .map((v) => "<option>" + esc(v) + "</option>")
         .join("")}</datalist></label>`,
   )
   .join("")}</section>
 <p data-group="2" hidden>La fuerza determina los PV y el ingenio ayuda en ruta. Una profesión mejora los ingresos. Puedes dejar vacíos clase, profesión y compañero.</p><button class="primary" type="submit">Comenzar campaña</button><div data-group="0">${historyView(world)}</div></form></div>`);
}
function pickStart(id) {
  $("#hero").elements.start.value = id;
  $(".map").outerHTML = atlas(world, id);
  $("#place").innerHTML = place(world.towns[id]) + "Punto de inicio";
}
function run(op) {
  const [cmd, arg] = op.split(":"),
    i = Number(arg),
    slot = slots?.[i];
  switch (cmd) {
    case "home":
      home();
      break;
    case "new":
      show(`<h2>Nueva partida</h2><div class="grid">
 <article><small>01 / ATLAS</small><h2>Mundo personalizado</h2><p>Configura la geografía, la historia y las reglas de vida.</p>${b("Configurar mundo", "custom", "primary")}</article>
 <article><small>02 / AZAR</small><h2>Vida al azar</h2><p>Universo y personaje aleatorios. Revisa las decisiones antes de empezar.</p>${b("Sortear una vida", "random")}</article>
 <article><small>03 / ESCENARIO ORIGINAL</small><h2>Aethrion</h2><p>Diego y Nocthar en el Cuervo Ciego. Incluye combate, magia e inventario.</p>${b("Empezar en Vareth", "classic")}</article></div>`);
      break;
    case "classic":
      open(db.insert(fresh()));
      break;
    case "continue":
      open(last.key);
      break;
    case "manage":
      manage();
      break;
    case "open":
      open(slot.key);
      break;
    case "export":
      db.download(slot.key);
      break;
    case "backup":
      db.download(key);
      break;
    case "import":
      file.click();
      break;
    case "copy": {
      const game = db.read(slot.key);
      db.insert({
        format: "classic-backup",
        game,
        checkpoint: JSON.parse(localStorage.getItem(slot.key + "-checkpoint")),
      });
      manage();
      break;
    }
    case "delete":
      if (
        confirm(
          "¿Eliminar " +
            slot.title +
            " · " +
            slot.key.slice(-6) +
            " y su checkpoint?",
        )
      ) {
        localStorage.removeItem(slot.key);
        localStorage.removeItem(slot.key + "-checkpoint");
        manage();
      }
      break;
    case "gpu": {
      const result = $("#gpu");
      result.textContent = "Comprobando adaptador…";
      Promise.resolve()
        .then(() => navigator.gpu?.requestAdapter())
        .then((a) => {
          result.textContent = a
            ? "Adaptador WebGPU disponible. No hay un modelo instalado."
            : "WebGPU no disponible. El motor por reglas sigue operativo.";
        })
        .catch(
          () =>
            (result.textContent =
              "No se pudo iniciar WebGPU. Puedes jugar con el motor local."),
        );
      break;
    }
    case "prefs":
      show(
        '<h2>Configuración</h2><p>Tamaño del texto en este dispositivo</p><div class="row">' +
          [16, 18, 21].map((v) => b(v + " px", "size:" + v)).join("") +
          "</div>" +
          b("Comprobar WebGPU", "gpu") +
          '<p id="gpu" role="status"></p>' +
          b("Volver", "home"),
      );
      break;
    case "size":
      localStorage.setItem("cda:text", i);
      font();
      break;
    case "custom":
      options();
      break;
    case "edit":
      options(world.settings, world.seed);
      break;
    case "random": {
      const seed = randomSeed(),
        pick = picker(seed);
      world = generate(
        seed,
        Object.fromEntries(
          Object.entries(settings).map(([k, [, v]]) => [k, pick(v)]),
        ),
      );
      character();
      run("roll");
      break;
    }
    case "roll": {
      const pick = picker(randomSeed()),
        form = $("#hero").elements;
      for (const [k, values] of Object.entries(fields))
        form[k].value = pick(values.slice(1));
      form.birth.value = pick(world.towns).id;
      pickStart(pick(world.towns).id);
      break;
    }
    case "tab":
      tab = i;
      selected = campaign.state.place;
      main.innerHTML = play(campaign, selected, tab);
      break;
    case "group":
      document
        .querySelectorAll("[data-group]")
        .forEach((el) => (el.hidden = Number(el.dataset.group) !== i));
      document
        .querySelectorAll(".pages button")
        .forEach((el, j) => el.classList.toggle("primary", i === j));
      break;
    case "pick":
      if ($("#hero")) pickStart(i);
      else {
        selected = i;
        main.innerHTML = play(campaign, i, tab);
      }
      break;
    default: {
      const next = structuredClone(campaign);
      act(next, cmd, i);
      db.write(key, next);
      campaign = next;
      selected = next.state.place;
      const s = next.state;
      if (
        s.chat ||
        s.event ||
        s.trip ||
        s.battle ||
        s.dead ||
        ["respond", "talk", "march", "trail", "reply", "go", "leave"].includes(
          cmd,
        )
      )
        tab = 0;
      else if (
        cmd === "enter" ||
        cmd === "room" ||
        ((cmd === "pass" || cmd === "help") && s.building >= 0)
      )
        tab = 1;
      main.innerHTML = play(next, selected, tab);
    }
  }
}
function safe(fn) {
  $("#notice").textContent = "";
  try {
    fn();
  } catch (e) {
    notify(e);
  }
}
function font() {
  const size = Number(localStorage.getItem("cda:text"));
  if ([16, 18, 21].includes(size))
    document.documentElement.style.fontSize = size + "px";
}
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-do]");
  if (target) safe(() => run(target.dataset.do));
});
document.addEventListener("keydown", (e) => {
  if (["Enter", " "].includes(e.key) && e.target.matches("g[data-do]")) {
    e.preventDefault();
    safe(() => run(e.target.dataset.do));
  }
});
main.addEventListener(
  "invalid",
  (e) => {
    const label = e.target.closest("[data-group]");
    if (label) run("group:" + label.dataset.group);
  },
  true,
);
main.onchange = (e) => {
  if (e.target.name === "start") pickStart(+e.target.value);
};
main.onsubmit = (e) => {
  e.preventDefault();
  safe(() => {
    const data = Object.fromEntries(new FormData(e.target));
    if (e.target.id === "intent") {
      const action = interpret(campaign, data.action);
      if (action) run(action);
      else
        $("#hint").textContent =
          "Acción desconocida, ambigua o no disponible aquí. No pasa el tiempo.";
      return;
    }
    if (e.target.id === "world") {
      const { seed, ...values } = data;
      world = generate(seed, values);
      character();
    } else {
      if (!data.name.trim()) throw Error("Escribe un nombre.");
      open(db.insert(begin(world, data)));
    }
  });
};
file.onchange = async () => {
  try {
    db.insert(JSON.parse(await file.files[0].text()));
    manage();
    notify("Partida importada en un espacio nuevo.");
  } catch {
    notify(
      "No se pudo importar. Comprueba el archivo y el espacio disponible.",
    );
  } finally {
    file.value = "";
  }
};
safe(() => {
  font();
  home();
});
