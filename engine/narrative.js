export function intro(h, t) {
  return [
    h.name,
    h.job || "Sin profesión",
    "Comienza en " + t.name,
    h.story,
    h.companion && "Viaja con " + h.companion,
  ]
    .filter(Boolean)
    .join(" · ");
}
export function arrival(t, s) {
  return (
    (t.magic ? "Brillan señales arcanas. " : "") +
    "Llegas a " +
    t.name +
    "." +
    (s.pace === "Breve"
      ? ""
      : " El camino cruza un paisaje de " +
        t.land.toLowerCase() +
        ". En el mercado se negocia con " +
        t.resource +
        ".")
  );
}
