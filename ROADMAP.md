# Alfa 0.4 · Alcance de la simulación

Las campañas procedurales tienen dos tipos de plano esquemático, edificios interactivos, residentes con horarios, rutas con nombre y un paraje por localidad. Cada trayecto se resuelve por turnos. El atlas muestra poblaciones y conexiones. Los parajes son excursiones desde cada población. En el mar se explora la orilla.

Los encuentros combinan reglas, tiradas y fragmentos de texto escritos. La demanda comercial surge de los precios de mercados vecinos. Todavía faltan interiores por habitaciones, peatones con trayectorias continuas, planos con trazados variados, hidrografía continua, navegación marítima, generación narrativa abierta y cadenas sociales complejas. Aethrion conserva su motor anterior.

# Crónicas del Abismo · Motor universal

El jugador elige quién es y dónde empieza. Aethrion es un escenario opcional. El motor no exige héroes, poderes, compañeros ni tramas predeterminadas.

## Auditoría previa y dependencia

Al iniciar esta entrega, main seguía en 569171b. El PR #1 (81985a8) añadía vistas, rutinas y validación, pero index.html conservaba una partida global. El validador exigía cuatro identidades concretas, la UI asumía Vareth y el motor de acciones invocaba a Elira y al encapuchado. No había ni menú ni grafo de viajes. Esta rama se apoya en el PR #1 para conservar esas mecánicas. Integrar primero #1 y después esta actualización.

## Alfa 0.3 · Estado real

| Área | Disponible | Próximo criterio de entrega |
| --- | --- | --- |
| Campañas | Nueva, continuar, listar, duplicar, eliminar con confirmación, importar como copia y exportar. Texto ajustable en el atlas. | Añadir nombres editables, búsqueda y gestión de cuotas. Migrar a IndexedDB con recuperación ante fallos. |
| Escenarios | Aethrion acepta guardados y checkpoints 0.1 y 0.2. Generación manual o al azar. | Extraer gradualmente reglas reutilizables del escenario original, conservando las pruebas. |
| Creación | Identidad libre, edad, género, aspecto, raza, subraza, cultura, religión, clase, profesión opcional, rasgos, herencia, fuerza, ingenio, talentos, habilidades, familia, economía, historia, vínculo, dinero, objetos, compañero, nacimiento e inicio. Azar y edición. | Dar efectos a todos los campos y modelar relaciones múltiples, equipo, compañeros autónomos y apariencia procedural. |
| Geografía | Grafo reproducible de 9, 16 o 25 localidades, rutas bidireccionales y mapa SVG. Cinco terrenos posibles con clima, recurso, cultura, coste de viaje y precio. | Relieve continuo, continentes, islas, mares, ríos, cuencas, aldeas, ciudades, fronteras naturales, redes comerciales, mazmorras, ruinas y puntos de interés. |
| Sociedad | Reinos por franjas, imperio o ciudades libres. Religiones locales, parentesco simple, oficios y confianza. Historia de 0, 10, 30 o 100 años con pactos o disputas entre vecinos, precios, recuerdos y rivalidades. | Facciones, gobernantes, dinastías, guerras, diplomacia, impuestos, producción y consumo. Simular generaciones, biografías, testigos, necesidades y rutinas fuera de pantalla. |
| Vida y reglas | Viaje con riesgo d20, conversación, trabajo, descanso, diario, checkpoint o muerte permanente. | Llevar al motor común combate táctico, inventario utilizable, magia, progresión y autonomía. Hoy esas mecánicas avanzadas pertenecen a Aethrion. |
| Narrativa | Texto local por reglas. Ritmo, ambientación y frecuencia de señales mágicas configurables. | Acciones libres, intenciones validadas, WebLLM opcional y alternativa sin modelo. |
| Plataforma | Cliente estático compatible con subdirectorios. Pruebas Chromium y WebKit. | Verificar Safari en iPad físico y publicación en Pages. Implementar PWA, pruebas sin conexión y migraciones versionadas. |

## Orden de las siguientes fases

1. Consolidar la persistencia y compartir reglas entre escenarios. Extender pruebas a importaciones de versiones futuras, dispositivos físicos, espacio agotado y varias pestañas.
2. Ampliar la geografía y su influencia en política, economía, transporte y cultura. Añadir criaturas, especies, ecosistemas, estaciones, clima dinámico y recursos agotables.
3. Integrar vida cotidiana, comercio, profesiones, investigación, salud, vivienda, justicia, relaciones multidimensionales y simulación histórica por regiones.
4. Completar combate, fabricación, arte visual, familias, romances consentidos, adopción, educación, envejecimiento, herencia, genealogía y sucesión libre.
5. Evaluar modelos locales, mejorar la narrativa sin IA y preparar instalación PWA.

## Auditoría de 0.1 (569171b)

El repositorio contenía un título en README y un único HTML con estilos, datos y motor integrados. No había pruebas. La historia comienza a las 21:47 en Vareth. Dos lugares accesibles, cinco regiones descriptivas y rumores estáticos. La economía varía el precio de la comida cada seis horas simuladas. El contador político no resuelve sucesos.

El texto se interpreta con expresiones regulares. La copia a ChatGPT es manual. Los cuatro personajes usaban tres indicadores sociales. Un sorteo cada cinco minutos podía sacar al encapuchado sin retorno. Solo Elira recordaba conversaciones. Presentarse repetidamente aumentaba su confianza sin límite.

El grimorio describe seis hechizos. La práctica contra el autómata usa dos ataques mágicos, escudo, acercamiento y daga. No hay iniciativa completa ni turnos de compañeros. El inventario descuenta pociones y raciones. El equipo es una lista fija. Familia muestra una ficha estática.

El esquema 1 se guarda en localStorage. La importación comprobaba pocos campos y reemplazaba el estado antes del renderizado. Restaurar sin un checkpoint válido invocaba fresh(). La carga inicial podía sobrescribir datos ilegibles. La clave se conserva en 0.2.
