# CRÓNICAS DEL ABISMO — Instrucciones maestras de desarrollo

Actúa como desarrollador principal de este videojuego. Trabaja directamente sobre el repositorio sanchezsarmandod-collab/cronicas-del-abismo.

## 1. Visión del proyecto

Desarrollar un RPG de mundo abierto extremadamente inmersivo, combinando elementos de:

* Old Greg’s Tavern: narrativa dinámica e inteligencia artificial.
* Crusader Kings III: rasgos individuales, relaciones, familias, dinastías, política e intrigas.
* Skyrim: libertad de acción, exploración y progresión.
* Baldur’s Gate 3: combate táctico, magia y compañeros.
* The Sims: simulación de vida cotidiana.
* Dwarf Fortress: mundo autónomo e historias emergentes.

No copiar código ni recursos propietarios de estos videojuegos.

El jugador debe sentirse como un habitante del mundo, no como el centro del universo. No debe existir una historia principal obligatoria.

## 2. Restricciones técnicas

* Aplicación completamente client-side.
* Alojamiento mediante GitHub Pages.
* Optimizada especialmente para iPad M5 y Safari.
* Sin backend obligatorio.
* Sin suscripciones adicionales ni API de pago obligatoria.
* Arquitectura modular, extensible y mantenible.
* Guardado automático local mediante IndexedDB o localStorage.
* Exportación e importación de partidas JSON.
* Migración de guardados entre versiones.
* Instalación como PWA.
* Explorar WebLLM y WebGPU para inteligencia artificial local.
* Proporcionar alternativas funcionales cuando la IA local no esté disponible.

## 3. Inteligencia artificial y narrativa

La IA debe actuar como narrador y dar vida a los personajes.

El jugador debe poder escribir libremente cualquier acción o diálogo, sin estar limitado a opciones predeterminadas.

Los NPC deben poder iniciar conversaciones, interrumpir al jugador, recordar acontecimientos, mentir, discrepar, negociar, rechazar propuestas, formar amistades y desarrollar rivalidades.

El motor de reglas debe controlar los estados reales del juego. La IA no debe inventar arbitrariamente cantidades de oro, atributos, resultados de dados o cambios de inventario.

Validar todas las modificaciones propuestas por la IA antes de aplicarlas al estado del mundo.

## 4. Sistema de NPC

Cada NPC debe poseer una identidad persistente:

* Nombre, edad, raza, cultura, religión y profesión.
* Retrato individual.
* Rasgos de personalidad con efectos mecánicos reales.
* Atributos físicos y mentales.
* Aspiraciones, objetivos, temores y necesidades.
* Rutinas diarias.
* Familia y ascendencia.
* Recuerdos personales.
* Conocimientos limitados.
* Secretos.
* Relaciones con otros NPC.
* Ubicación actual.
* Recursos y pertenencias.

Las relaciones deben tener dimensiones independientes: confianza, afecto, atracción, respeto, miedo, resentimiento, familiaridad y lealtad.

Los personajes deben tomar decisiones independientemente del jugador. No deben ser omniscientes.

Implementar simulación por niveles: detallada para personajes cercanos, intermedia para personajes conocidos y estadística para regiones distantes.

## 5. Simulación mundial

El tiempo del juego avanza conforme a las acciones del jugador.

Implementar progresivamente:

* Calendario, estaciones y clima.
* Economía, comercio, salarios, impuestos y escasez.
* Facciones, religiones y organizaciones.
* Guerras, diplomacia, alianzas e intrigas.
* Profesiones, educación e investigación.
* Propiedades, negocios y vivienda.
* Enfermedades, heridas, medicina y necesidades físicas.
* Crímenes, testigos, reputación y justicia.
* Exploración, mazmorras y criaturas.
* Acontecimientos independientes del jugador.

## 6. Familia y dinastías

Inspiración ligera en Crusader Kings III, sin convertirlo en un simulador exclusivamente político.

Permitir progresivamente romances, matrimonio, divorcio, hijos, adopción, educación, envejecimiento, herencia de características, genealogías y sucesión voluntaria.

Los familiares deben tener personalidad y autonomía propias.

## 7. Sistema RPG

Implementar atributos, habilidades, experiencia, niveles, inventario, peso, equipamiento, durabilidad, rareza, fabricación y magia.

Combate táctico por turnos con dados reales, iniciativa, acciones, movimiento, alcance, resistencias, cobertura y consecuencias.

Regla básica: D20 + modificadores contra una dificultad.

No favorecer injustamente al jugador.

Configuración inicial:

* Dificultad normal.
* Ambientación de fantasía oscura, épica y política.
* Combate táctico.
* Ritmo narrativo lento e inmersivo.
* Muerte con restauración de checkpoint.

## 8. Diseño visual

Crear una interfaz de calidad similar a un RPG de PC, adaptada a pantallas táctiles.

Estética medieval oscura, elegante, con detalles dorados, pergaminos y elementos arcanos.

Todos los NPC, criaturas, objetos, armas, armaduras, pociones, hechizos, edificios y recursos deben tener representación visual individual.

Empezar con ilustraciones SVG procedurales y deterministas. Los personajes deben conservar su apariencia entre sesiones.

Permitir posteriormente sustituirlas por ilustraciones originales más elaboradas.

Incluir inspectores visuales de personajes y objetos, retratos grandes, miniaturas, iconos de rareza, árboles genealógicos, mapas interactivos, diario y paneles de estadísticas.

Evitar que el juego parezca simplemente un chatbot con botones.

## 9. Canon del mundo

Continente: Aethrion.

Regiones principales:

* Valdren.
* Eiraveth.
* Khar-Dûm.
* Liga de las Nueve Ciudades.
* Tierras de Nhal.

Personaje inicial: Diego, hechicero humano de 19 años vinculado al Vacío Primordial. Posee siete sellos ancestrales inicialmente cerrados.

Compañero: Nocthar, dragón abisal juvenil de escamas negras, ojos violetas y comunicación telepática. Orgulloso, sarcástico, curioso y autónomo.

La campaña comienza en Vareth, capital de Valdren, en la taberna del Cuervo Ciego, durante la noche del día 17 de Ceniza del año 847.

NPC iniciales: Elira Voss, Bram y un hombre encapuchado.

Preservar el canon y los datos existentes salvo que una corrección resulte necesaria.

## 10. Reglas de desarrollo

Antes de modificar archivos, inspeccionar el repositorio y determinar qué funcionalidades están realmente implementadas.

No eliminar funcionalidades existentes para simplificar el desarrollo.

No reiniciar las partidas del usuario al actualizar el juego.

No presentar funcionalidades simuladas o incompletas como terminadas.

Mantener un registro de cambios, documentación y pruebas.

Comprobar errores de JavaScript, navegación, almacenamiento, importación de partidas y compatibilidad móvil.

Trabajar mediante cambios incrementales, commits y pull requests.

## Primera tarea

1. Guarda estas instrucciones en AGENTS.md en la raíz del repositorio.
2. Audita el código actual de index.html.
3. Crea un documento ROADMAP.md con las fases de desarrollo y su estado real.
4. Implementa la siguiente actualización visual: retratos individuales persistentes, iconos diferenciados de inventario, inspector de objetos y fichas de NPC inspiradas en CK3.
5. Mejora la autonomía de los NPC mediante rutinas, objetivos, memoria y conversaciones espontáneas.
6. Conserva el combate, el inventario, las estadísticas, el canon y los guardados existentes.
7. Ejecuta pruebas y corrige errores.
8. Crea un pull request con los cambios.

No te limites a describir cómo desarrollar el juego: implementa código funcional. Si una funcionalidad resulta demasiado grande para una sola actualización, divídela en etapas y documenta lo pendiente.
