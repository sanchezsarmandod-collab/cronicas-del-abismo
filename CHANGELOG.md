# Alfa 0.7

- Conversaciones de varios temas, acceso directo desde la sala y persistencia al recargar.
- Luces, lluvia, bruma y nieve con movimiento opcional según las preferencias del dispositivo.
- Iniciativa, retirada táctica, intervención de compañero, progreso mágico, capa reparable y heridas durante el desafío.
- Migración aditiva de campañas y checkpoints del esquema 3.

# Alfa 0.6 · Vecinos

- Localización compartida entre plano, salas, fichas y diálogos.
- Conversaciones espontáneas, recuerdos, peticiones y negativas según la confianza.
- Horarios del mercado, inventario limitado, consumo de pan y reposición por entregas.
- Regresión de partidas, conversación pendiente y restauración.

# Alfa 0.5.1 · Interfaz de aventura

- Apertura con un habitante local, tres respuestas y memoria en campañas nuevas.
- Ilustración de día o noche, retratos e iconos compartidos con el escenario original.
- Siete secciones durante el juego y cinco apartados para el creador.
- Pruebas de navegación táctil, desbordamiento, persistencia del diálogo y regresión del escenario original.

# Alfa 0.5 · Vida cotidiana

- Nuevos campos opcionales de progreso, necesidades, combate, región, propiedades y salas en el esquema 3. Se completan al cargar la partida y su checkpoint. Aethrion mantiene el esquema 1.
- Salas y servicios, equipo, consumibles, comercio, profesión, vivienda, ingresos diarios, noticias y respuesta local a crisis.
- Relaciones autónomas básicas, fichas de habitantes, órdenes por texto y diagnóstico WebGPU.
- Desafío por turnos con victoria, retirada, derrota y reanudación.
- Plan único con criterios de cierre y limitaciones en ROADMAP.md.

# Alfa 0.4 · Caminos

- Planos locales con cuatro o seis edificios y ubicación horaria de los residentes.
- Caminos con nombre, duración por distancia, terreno y talento. Viajes interrumpibles, exploración y recolección.
- Monte, sierra, lago, mar, bosque y valle con topónimos estables por semilla.
- Clima cada doce horas, mercados diarios, encargos por demanda y encuentros opcionales con consecuencias persistentes.
- Pruebas de ida y vuelta, decisiones, pago único y reanudación en navegador.

# Alfa 0.3 · Atlas de campañas

- Menú, espacios independientes y gestión de copias JSON.
- Escenario clásico opcional y compatibilidad con claves, partidas y checkpoints anteriores.
- Creador editable, azar, generador por semilla, antecedentes y rutas interactivas.
- Primer ciclo de vida procedural con trabajo, viajes, peligro, conversación y descanso.
- Validación de conectividad y corrección de coordenadas fraccionarias en mapas de 16 localidades.

# Alfa 0.2 · El Cuervo Ciego

- En Personajes, toca un retrato para consultar rasgos, actividad visible, objetivo, vínculos y recuerdos. Conversar cuesta dos minutos. La desconfianza de Elira eleva la dificultad de persuasión hasta ganar confianza.
- A las 22:00 Elira sigue al encapuchado si compartían lugar. Si no lo vio, pregunta en la taberna. Los cambios de turno continúan durante el descanso. Bram recuerda si sirvió comida. Nocthar interviene por telepatía.
- En Inventario, selecciona una pieza para ver cantidad, estado y uso. Selecciona una poción o ración y pulsa Usar para consumirla.
- Se mantienen las claves de la alfa. La migración añade campos en memoria al cargar y se guarda con la siguiente acción. Se suspende la escritura si el guardado local es ilegible. Importar una partida válida reemplaza la partida y establece su checkpoint. Al restaurar sin checkpoint válido se conserva el estado. En derrota sin checkpoint se usa una copia en memoria.
- Se reformateó el HTML y se separaron las vistas y la simulación en court.js, court.css y life.js. Publicar los cuatro archivos juntos y conservar el origen del sitio para acceder al mismo almacenamiento.
