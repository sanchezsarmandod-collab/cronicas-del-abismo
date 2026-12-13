# Alfa 0.7 · Conversaciones y desafíos

En una campaña generada puedes hablar con quien esté en tu sala sin gastar otra hora. Pregunta por distintos temas antes de despedirte. Las preguntas ya formuladas se ocultan y el diálogo se guarda al recargar. También puedes salir con otra acción. Buscar a alguien que esté en otro lugar sigue costando una hora.

En Lugar elige el taller y el banco de trabajo. El desafío puede causar la muerte. La iniciativa decide si el autómata avanza antes del primer turno. Puedes tomar distancia o retirarte. Si creaste un compañero, interviene cada dos rondas y puede curarte una vez por desafío en lugar de atacar. En mundos con magia aprende Chispa en el depósito. Tras tres lanzamientos se desbloquea Barrera, que cuesta cuatro PM y protege durante dos rondas.

La capa otorga dos puntos de defensa o tres si la refuerzas. Se desgasta al recibir daño en el desafío. Repararla cuesta dos monedas y reforzarla cuesta ocho. Las copias de capa comparten el mismo estado de equipo. Si los PV bajan a un tercio o menos tras un golpe, una herida aplica −2 a ataque y viaje hasta recibir cuidados o descansar.

Prueba específica con `node test_duel.mjs`. La campaña clásica permanece separada.

# Alfa 0.6 · Vecinos

En campañas generadas, **Gente** muestra el edificio, sala y actividad. Buscar a un habitante lleva una hora y te desplaza a su ubicación. Si duerme o no se fía, puede rechazar la conversación. Al trabajar, esperar o entrar en un edificio, alguien puede acercarse si coincide contigo en la misma sala. Las conversaciones no interrumpen viajes, encuentros ni combates.

Responde desde Aventura con los botones o con órdenes como «¿Cómo estás?», «¿Qué se cuenta?» o «Pedir un favor». El personaje recuerda hasta seis temas personales recientes. La confianza, el hambre y las reservas condicionan sus respuestas. Los textos son locales y siguen reglas. El indicador de atracción sigue pendiente.

El mercado atiende de 08:00 a 12:00 y de 14:00 a 18:00. Una persona por localidad intenta conseguir pan a las 7 y a las 19. La reposición depende de la escasez y los envíos. Cada campaña conserva comerciantes, existencias y conversaciones en el esquema 3. Los campos nuevos son opcionales al cargar versiones anteriores. El escenario clásico conserva su motor.

Pruebas adicionales con `node test_neighbors.mjs`. Las de navegador también verifican que una conversación se pueda retomar y responder por texto.

# Alfa 0.5.1 · Aventura

![Inicio de una campaña en horizontal](docs/aventura.png)

En las campañas generadas, Aventura abre el diálogo y reúne las acciones. Puedes responder tocando una frase o escribiéndola. También puedes explorar sin responder. El personaje recuerda tu elección. Las partidas anteriores conservan su escena y su diario.

- **Lugar** muestra los edificios, las salas y sus servicios.
- **Mapa** reúne los caminos, destinos y encargos de transporte.
- **Gente** muestra retratos, vínculos y conversaciones.
- **Mochila** reúne los objetos y sus acciones.
- **Personaje** agrupa estadísticas, necesidades y reglas.
- **Diario** conserva conversaciones, noticias e historia.

El contenido largo se desplaza dentro del panel. La navegación sigue visible. En viaje o combate, vuelve a Aventura para continuar. Aethrion mantiene su interfaz original.

# Crónicas del Abismo · Alfa 0.5

En una campaña procedural, escribe «Entrar en el mercado» o toca el edificio. En Puestos compra pan, bálsamo o una capa. En Almacén vende objetos o abre un puesto por 35 monedas. Su renta de 0 a 4 monedas depende de la escasez y el riesgo. Compra una vivienda en el patio por 25 monedas para dormir gratis en esa localidad.

En el taller puedes transformar lavanda en bálsamo. Si hay magia, visita Depósito para aprender Chispa. El desafío del banco de trabajo puede ser mortal. Acércate para golpear, protégete para recuperar maná o retírate. Comer y dormir evitan penalizaciones a partir de 75 puntos de hambre o fatiga. Abre Noticias para consultar las últimas 36 novedades.

Las salas son fichas interactivas. Sus servicios se pueden usar aunque el responsable esté ausente. El stock de la tienda es ilimitado. Las órdenes admiten frases concretas como «trabajar», «hablar con Lúa», «entrar en el taller», «viajar a» seguido del nombre de un destino vecino y «explorar» en un paraje. Configuración permite comprobar el adaptador WebGPU. No instala ningún modelo.

Para las pruebas adicionales ejecuta `node test_life.mjs`. Usa la misma raíz y entorno descritos abajo.

# Crónicas del Abismo · Alfa 0.4

En una campaña procedural existente o nueva, toca un edificio del plano para entrar. Cada movimiento local cuesta una hora. Los puntos dorados indican quién está dentro o en la calle. La lista de habitantes permite conversar directamente como en 0.3.

Elige Alrededores para visitar el paraje local o una ruta del atlas para ir a otra población. Cada trayecto consume horas del juego en dos etapas. Puedes guardar y salir entre ambas. Explorar cuesta dos horas y puede añadir un recurso a las pertenencias. Regresar también lleva tiempo.

Los precios cambian al pasar la medianoche. Cuando una población vecina con otro recurso tiene precios altos, puedes aceptar un envío. Entrega allí en 24 horas para cobrar la tarifa completa. Los encuentros ocasionales al trabajar, desplazarte, esperar o explorar son opcionales. Ayudar consume tiempo, mejora la confianza y puede abaratar el mercado.

Los guardados procedurales de 0.3 siguen en el esquema 3. Los campos de viaje, edificio, encuentro, entorno, precios y carga se añaden al utilizarlos. Evita abrir una partida de 0.4 con versiones anteriores durante un viaje.

# Crónicas del Abismo · Alfa 0.3

Sirve la raíz con `python -m http.server 8000` y abre http://localhost:8000/. En GitHub Pages publica la raíz completa, incluida la carpeta engine. Los módulos requieren HTTP o HTTPS. Para mantener las partidas usa el mismo navegador y origen. No hay sincronización remota.

- **Continuar** reconoce la partida original en `cda-local-alpha-1`. Se añaden campos de 0.2 en memoria y se persisten en la siguiente acción. Se conserva la clave antigua del checkpoint. No borres ese espacio si quieres seguir usando la versión anterior.
- **Administrar campañas** permite exportar la partida y su checkpoint juntos. La importación del menú crea un espacio con UUID nuevo. Dentro de Aethrion el importador clásico sigue sustituyendo el espacio abierto y su checkpoint.
- **Nueva partida** ofrece Vareth, un mundo configurable o una vida aleatoria editable. Repite semilla y ajustes para obtener el mismo mundo inicial. Las tiradas posteriores son independientes. Pulsa una localidad conectada y confirma el viaje. También hay botones de ruta.
- La fuerza aumenta PV, el ingenio y un compañero reducen el riesgo, Orientación acorta viajes, Afable mejora la confianza, la profesión aumenta el salario y el origen económico modifica el capital. Nacimiento, apariencia, herencia y varios campos libres son descriptivos. El compañero procedural es un nombre con bonificación. La magia ambiental no concede hechizos.
- Con muerte permanente se bloquean nuevas acciones. El checkpoint alternativo devuelve estado y recuerdos al inicio o al último descanso. Exporta periódicamente. localStorage tiene cuota limitada. Evita editar una campaña en dos pestañas.

## Arquitectura

`app.js` coordina menú y formularios. En `engine/`, world genera la red, character crea al protagonista, society simula antecedentes y conversaciones, state crea campañas y snapshots, rules resuelve acciones, narrative redacta resultados, storage valida y persiste y view dibuja el atlas y las fichas. El formato 3 guarda el mundo completo y su versión de generador. Los IDs locales de nodos y habitantes son estables dentro de cada espacio.

El adaptador de esquema 1 está en classic.js. Aethrion conserva su propia interfaz y reglas en aethrion.html, life.js y court.js. La separación del motor nuevo está hecha, la extracción del motor antiguo es parcial.

## Pruebas

Con Node 24 ejecuta `node test_world.mjs` para comprobar 120 universos, conectividad, reproducibilidad, viajes, muerte y restauración de recuerdos. Las pruebas de navegador también crean campañas originales y generadas, importan la alfa 0.2, comprueban aislamiento, duplicación, eliminación, mapas táctiles y exportación.

Con Python, Playwright, Chromium en /usr/bin/chromium y el historial de Git que incluye 569171b, ejecuta `python test_game.py`. Para WebKit instala sus dependencias con `python -m playwright install --with-deps webkit` y ejecuta `python test_game.py webkit`.

La prueba sirve el juego en localhost con un perfil temporal. Crea una partida en la alfa anterior, actualiza, recorre diez vistas en cuatro anchos táctiles, compara SVG y estado, consume una poción, continúa el combate, prueba horarios y diálogo, recarga, exporta, importa y comprueba recuperación y datos dañados.
