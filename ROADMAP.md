# Crónicas del Abismo · Hoja de ruta común

El juego es un motor de vida y RPG sin historia obligatoria. Aethrion es un escenario opcional. Cada entrega debe conservar el progreso, probar la importación y documentar las diferencias entre escenarios. Los números indican objetivos de trabajo. Las funciones adelantadas no cierran una fase por sí solas.

| Fase | Ya se puede probar | Criterios pendientes para cerrar |
| --- | --- | --- |
| 0.3 · Campañas | Menú, guardados separados, azar, creador, semillas, atlas y antecedentes | Conservar las pruebas de aislamiento y compatibilidad en cada versión. |
| 0.4 · Geografía | Mapas locales, rutas por etapas, parajes, encuentros y envíos | Planos variados con zoom, ríos, relieve y fronteras, navegación, más edificios y rutas alternativas. |
| 0.5 · Edificios y vida | Dos salas por edificio, responsables, ocupación por hora, compra y venta, vivienda, puesto, riesgo regional y noticias | Interiores espaciales, aforos, propietarios con cuentas, empleados por turnos, mobiliario utilizable, existencias y obras. |
| 0.6 · Habitantes | Rutinas por sala, rasgos y oficios, conversación espontánea local, memoria, afinidad y siete indicadores de relación con el jugador. | Desplazamiento continuo, necesidades individuales completas, difusión de noticias, atracción y relaciones más complejas. |
| 0.7 · RPG común | Iniciativa, apoyo de compañero, distancia, heridas, Chispa y Barrera, capa reforzable y reparable, necesidades y progresión | Compartir reglas con Aethrion. Añadir encuentros fuera del taller, cobertura espacial, resistencias, turnos completos de aliados, peso, rareza y durabilidad por objeto, más hechizos y recetas. |
| 0.8 · Economía y construcción | Precios, retrasos de suministros, patrullas, vivienda y rentas básicas | Simular producción, nóminas, impuestos, construcción, terrenos, contratos, escuelas, salud y justicia con testigos. |
| 0.9 · Familias y política | Lazos iniciales y respuesta automática del consejo | Envejecimiento, cortejo consentido, matrimonios, divorcio, adopción, hijos, herencia, sucesión, genealogías, facciones, elecciones, diplomacia y guerras. |
| 0.10 · Narración | Órdenes breves validadas y diagnóstico WebGPU sin descargas | Medir WebLLM en iPad, limitar memoria, validar propuestas contra las reglas, ofrecer conversación libre y alternativa sin modelo. |
| 1.0 · Estabilidad | Aplicación estática y regresión en Chromium y WebKit | IndexedDB y rescate de partidas, instalación PWA, modo sin red, rendimiento con mundos grandes, accesibilidad, equilibrio y pruebas físicas en Safari. |

## Alfa 0.6 · Alcance y pruebas de aceptación

La ubicación del residente se calcula en cada turno y coincide en el plano, la ficha y el interior. Se simulan el comercio y el consumo de pan en otras localidades. Los turnos se aplican al mercado. La posada, el taller y los otros servicios aún no requieren personal. Las entregas afectan al comerciante cuando está de turno. La representación de las salas sigue siendo esquemática.

Pruebas para conservar en la siguiente entrega

1. Elegir un residente, seguir su recorrido entre dos habitaciones y localizarlo después de recargar.
2. Cerrar un negocio al acabar el turno y comprobar que solo atiende el personal presente.
3. Hacer que una entrega altere existencias, precios y decisiones del propietario. Repetir con el jugador en otra región.
4. Exportar, importar y restaurar los estados anteriores sin perder las salas, el historial ni el checkpoint.

## Registro de alcance anterior

### Alfa 0.4 · Alcance de la simulación

Las campañas procedurales tienen dos tipos de plano esquemático, edificios interactivos, residentes con horarios, rutas con nombre y un paraje por localidad. Cada trayecto se resuelve por turnos. El atlas muestra poblaciones y conexiones. Los parajes son excursiones desde cada población. En el mar se explora la orilla.

Los encuentros combinan reglas, tiradas y fragmentos de texto escritos. La demanda comercial surge de los precios de mercados vecinos. Todavía faltan interiores por habitaciones, peatones con trayectorias continuas, planos con trazados variados, hidrografía continua, navegación marítima, generación narrativa abierta y cadenas sociales complejas. Aethrion conserva su motor anterior.

## Auditoría de 0.1 (569171b)

El repositorio contenía un título en README y un único HTML con estilos, datos y motor integrados. No había pruebas. La historia comienza a las 21:47 en Vareth. Dos lugares accesibles, cinco regiones descriptivas y rumores estáticos. La economía varía el precio de la comida cada seis horas simuladas. El contador político no resuelve sucesos.

El texto se interpreta con expresiones regulares. La copia a ChatGPT es manual. Los cuatro personajes usaban tres indicadores sociales. Un sorteo cada cinco minutos podía sacar al encapuchado sin retorno. Solo Elira recordaba conversaciones. Presentarse repetidamente aumentaba su confianza sin límite.

El grimorio describe seis hechizos. La práctica contra el autómata usa dos ataques mágicos, escudo, acercamiento y daga. No hay iniciativa completa ni turnos de compañeros. El inventario descuenta pociones y raciones. El equipo es una lista fija. Familia muestra una ficha estática.

El esquema 1 se guarda en localStorage. La importación comprobaba pocos campos y reemplazaba el estado antes del renderizado. Restaurar sin un checkpoint válido invocaba fresh(). La carga inicial podía sobrescribir datos ilegibles. La clave se conserva en 0.2.
