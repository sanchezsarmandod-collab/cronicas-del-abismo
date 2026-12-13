import { basics } from "./rpg.js";
export const fields = {
  name: ["Nombre", "Ena", "Oriel", "Lino", "Mara"],
  age: ["Edad", 24, 19, 36, 58],
  gender: ["Género", "", "Mujer", "Hombre", "No binario"],
  look: ["Apariencia", "", "Pelo cobrizo", "Ojos oscuros"],
  race: ["Raza", "Humana", "Elfa", "Enana"],
  subrace: ["Subraza", "", "Del valle", "De las islas"],
  culture: ["Cultura", "", "Trashumante", "Urbana"],
  faith: ["Religión", "", "Solar", "Ninguna"],
  role: ["Clase", "", "Explorador", "Artesana"],
  job: ["Profesión (opcional)", "", "Mercader", "Médica"],
  trait: ["Personalidad", "Afable", "Tenaz", "Prudente"],
  legacy: ["Herencia", "", "Vista aguda", "Resistencia"],
  strength: ["Fuerza", 10, 8, 16],
  wit: ["Ingenio", 10, 14, 18],
  talent: ["Talentos", "", "Música", "Orientación"],
  skills: ["Habilidades", "", "Trueque", "Costura"],
  family: ["Origen familiar", "", "Familia de pastores", "Huérfana"],
  status: ["Origen económico", "Modesto", "Acomodado", "Pobre"],
  story: ["Trasfondo", "", "Busco un oficio", "Vuelvo del exilio"],
  relation: ["Vínculo con el primer habitante", "", "Amistad", "Rivalidad"],
  gold: ["Monedas de base", 12, 4, 25],
  items: [
    "Pertenencias (separadas por comas)",
    "Pan, Capa",
    "Cuerda, Cuaderno",
    "Pan",
  ],
  companion: ["Compañero (opcional)", "", "Nube", "Soren"],
};
export function createHero(data, town) {
  const hero = { id: "hero", ...basics, ...data };
  hero.culture ||= town.culture;
  hero.faith ||= town.faith;
  hero.gold =
    +data.gold +
    (data.status === "Acomodado" ? 15 : data.status === "Pobre" ? -4 : 0);
  hero.gold = Math.max(0, hero.gold);
  hero.items = data.items
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
  hero.hp = hero.max = 10 + Number(data.strength);
  town.people[0].trust =
    data.relation === "Rivalidad" ? -5 : data.relation ? 5 : 0;
  if (data.relation)
    town.people[0].mem.push(data.relation + " con " + hero.name);
  return hero;
}
