# Avisos de terceros

SHYRLEY incluye componentes de terceros en `ocr/` para leer etiquetas de equipos de forma local. Los textos de licencia y los avisos originales se conservan sin cambios en esa carpeta.

| Componente | Archivos en `ocr/` | Licencia y avisos |
| --- | --- | --- |
| Tesseract.js (cliente y worker) | `tesseract.min.js`, `worker.min.js` | Apache-2.0: `LICENSE-TESSERACT.txt`. Aviso del bundler (regenerator-runtime, MIT): `tesseract.min.js.LICENSE.txt` |
| Tesseract core (WASM) | `tesseract-core-simd.wasm.js` | Apache-2.0: `LICENSE-CORE.txt` |
| Modelos de idioma tessdata_fast (inglés y español) | `eng.traineddata.gz`, `spa.traineddata.gz` | Apache-2.0: `NOTICE-ENG.txt`, `NOTICE-SPA.txt` |

## Código reutilizado de `plantillas-extension`

| Componente | Archivos | Licencia y avisos |
| --- | --- | --- |
| Lectura OCR, preprocesado, extractores por tipo de equipo y selector de imagen, adaptados de `plantillas-extension` (AnGeLJoHnLl), reutilizados con autorización de la persona responsable del proyecto | `ocr/engine.js`, selector de imagen en `content.js` | MIT: `assets/vendor/plantillas-extension/LICENSE-plantillas-extension.txt` |

El lector ya no incluye ni usa lectura de códigos de barras (ZXing se retiró).
