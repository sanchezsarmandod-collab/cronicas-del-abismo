# Aethrion · Plan de desarrollo

## Auditoría de 0.1 (569171b)

El repositorio contenía un título en README y un único HTML con estilos, datos y motor integrados. No había pruebas. La historia comienza a las 21:47 en Vareth. Dos lugares accesibles, cinco regiones descriptivas y rumores estáticos. La economía varía el precio de la comida cada seis horas simuladas. El contador político no resuelve sucesos.

El texto se interpreta con expresiones regulares. La copia a ChatGPT es manual. Los cuatro personajes usaban tres indicadores sociales. Un sorteo cada cinco minutos podía sacar al encapuchado sin retorno. Solo Elira recordaba conversaciones. Presentarse repetidamente aumentaba su confianza sin límite.

El grimorio describe seis hechizos. La práctica contra el autómata usa dos ataques mágicos, escudo, acercamiento y daga. No hay iniciativa completa ni turnos de compañeros. El inventario descuenta pociones y raciones. El equipo es una lista fija. Familia muestra una ficha estática.

El esquema 1 se guarda en localStorage. La importación comprobaba pocos campos y reemplazaba el estado antes del renderizado. Restaurar sin un checkpoint válido invocaba fresh(). La carga inicial podía sobrescribir datos ilegibles. La clave se conserva en 0.2.

## Fases y criterios

| Fase | Estado | Siguiente entrega verificable |
| --- | --- | --- |
| 1 · Base local | Parcial en 0.1 | Mantener pruebas de regresión al separar el motor y los datos del HTML. |
| 2 · Vareth | Implementada en 0.2 para cuatro personajes y doce objetos | Fichas, inspector, horarios, recuerdos y conversación local por reglas. Las miniaturas comparten el SVG del inspector. |
| 3 · Persistencia y distribución | Parcial | Probar en Safari de iPad físico. Verificar Pages, añadir manifiesto, caché PWA con actualización segura y migraciones para nuevas versiones. |
| 4 · Sociedad | Parcial | Hoy hay confianza, afecto, respeto y familiaridad. Añadir las otras cuatro dimensiones, relaciones entre NPC, necesidades, secretos, testigos, identidad ampliada y simulación por distancia. |
| 5 · Exploración y mundo | Pendiente más allá del prototipo | Mapa interactivo, rutas, estaciones, clima, producción, salarios, impuestos, escasez, oficios, educación, salud, vivienda, justicia, facciones, diplomacia y guerras. |
| 6 · RPG táctico | Parcial | Iniciativa, cobertura, resistencias, compañeros, fabricación, equipamiento intercambiable, peso, rareza y durabilidad. Ampliar ilustraciones a criaturas, hechizos y entornos. |
| 7 · Dinastías | Pendiente | Relaciones consentidas, matrimonio, separación, adopción, hijos, envejecimiento, genealogía y sucesión voluntaria. |
| 8 · Narración libre | Pendiente | Medir memoria y latencia de WebLLM con WebGPU opcional. Validar intenciones con el motor antes de aplicar cambios. Conservar alternativa local sin modelo. |

Los horarios actuales cubren el reparto inicial. Los diálogos proceden de frases escritas y la investigación de Elira tiene dos rutas. No existe planificación general ni comprensión abierta del lenguaje.
