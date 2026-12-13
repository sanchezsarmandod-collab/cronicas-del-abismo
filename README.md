# cronicas-del-abismo

## Alfa 0.2

Desde la raíz, ejecuta `python -m http.server 8000` y abre http://localhost:8000/. No se requieren dependencias para jugar. Antes de cambiar de navegador u origen, exporta el JSON en Guardado. La importación sustituye también el checkpoint.

Consulta [el plan y la auditoría](ROADMAP.md) y [los cambios](CHANGELOG.md).

## Regresión

Con Python, Playwright, Chromium en /usr/bin/chromium y el historial de Git que incluye 569171b, ejecuta `python test_game.py`. Para WebKit instala sus dependencias con `python -m playwright install --with-deps webkit` y ejecuta `python test_game.py webkit`.

La prueba sirve el juego en localhost con un perfil temporal. Crea una partida en la alfa anterior, actualiza, recorre diez vistas en cuatro anchos táctiles, compara SVG y estado, consume una poción, continúa el combate, prueba horarios y diálogo, recarga, exporta, importa y comprueba recuperación y datos dañados.
