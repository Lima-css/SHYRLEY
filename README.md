<div align="center">

# 🌸 SHYRLEY
### Asistente de gestión para Laraigo

**Extensión de navegador para agilizar la atención de tickets, con controles explícitos y herramientas de prueba.**

![Chrome](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4?logo=googlechrome&logoColor=white)
![Edge](https://img.shields.io/badge/Edge-compatible-0078D7?logo=microsoftedge&logoColor=white)
![Release](https://img.shields.io/badge/Canal-PRUEBAS-orange)
![License](https://img.shields.io/badge/Código%20propio-propietario-8A2BE2)

</div>

---

## ✨ Qué incluye

- 🧭 Asistencia para tickets y respuestas basadas en servicio y submotivo.
- 🧩 Plantillas editables y herramientas de derivación PEXT FTTH.
- 🔐 Códigos de autorización para reenvío de señal, con secuencia por fecha de Perú.
- ⏱️ Copia y envío de respuestas, temporizador y opciones de cierre.
- 🔎 Lectura OCR de etiquetas de equipos desde imágenes del chat.
- 🧪 Simuladores para practicar con información ficticia.

> SHYRLEY está en el canal **PRUEBAS**. Verifica cada flujo en tu entorno de Edge o Chrome antes de usarlo durante una atención real.

## 🚀 Instalación en Chrome o Edge

1. Descarga o clona esta rama y descomprime el archivo si corresponde.
2. Abre `chrome://extensions` o `edge://extensions`.
3. Activa **Modo de desarrollador** y elige **Cargar descomprimida**.
4. Selecciona la carpeta raíz de este repositorio (la que contiene `manifest.json`).
5. Abre Laraigo y configura tu perfil desde el panel de SHYRLEY.

Después de actualizar los archivos, usa **Recargar** en la página de extensiones.

## 🔎 OCR y privacidad

Al pulsar 🎯 y seleccionar una imagen del chat, SHYRLEY intenta reconocer el texto de la etiqueta (por ejemplo, serie o C MAC). La ruta prioriza OCR.Space y utiliza Tesseract local como respaldo. **La imagen seleccionada se transmite a OCR.Space para el reconocimiento en la nube.** El OCR local requiere que el servicio no responda o que el flujo cambie a la alternativa local. No se decodifican códigos de barras.

El OCR de nube utiliza una clave integrada en el código de la extensión; las claves integradas pueden recuperarse del repositorio o del paquete instalado. Evita reutilizarla fuera del entorno previsto y rótala si se expone o se comparte el paquete. Consulta [avisos de terceros](THIRD_PARTY_NOTICES.md) para las licencias de los motores incluidos.

## 🧪 Simulador

El simulador usa una captura local de Laraigo y casos ficticios; no accede a tickets reales. Para iniciarlo, desde la carpeta del repositorio ejecuta:

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Luego abre <http://127.0.0.1:8765/simulator/simulador.html>. La guía está en [Pruebas y simulador](docs/guides/testing.md).

## 🗂️ Estructura del repositorio

| Ruta | Contenido |
| --- | --- |
| `manifest.json` | Punto de entrada requerido por Chrome y Edge. |
| `src/` | Código de la extensión agrupado por función: background, puentes, contenido, popup y TOA. |
| `assets/` | Recursos gráficos de SHYRLEY e iconos de la extensión. |
| `data/` | Catálogo de referencia para reconocimiento de equipos. |
| `ocr/` | Página, motor y modelos locales de OCR. |
| `ocr/vendor/` | Distribuciones de Tesseract incluidas. |
| `simulator/` | Simuladores, muestras y captura local de Laraigo. |
| `docs/` | Guías actuales e historial de cambios. |
| `licenses/` | Textos de licencias y avisos de dependencias de terceros. |

La [guía de estructura](docs/REPOSITORY_GUIDE.md) explica dónde ubicar futuras aportaciones. La raíz conserva solo el manifiesto y los documentos principales del proyecto.

## 📄 Licencia y créditos

El código original de SHYRLEY se distribuye bajo **todos los derechos reservados**. Los componentes de terceros conservan sus propias licencias y avisos; la licencia de SHYRLEY no los reemplaza. Revisa [LICENSE](LICENSE) y [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Gracias a las personas que mantienen las bibliotecas de OCR y los modelos lingüísticos incluidos. Los avisos conservan sus atribuciones originales.

## 🧭 Documentación

- [Guía de pruebas](docs/guides/testing.md)
- [Guía de estructura](docs/REPOSITORY_GUIDE.md)
- [Convención de commits](docs/COMMIT_CONVENTION.md)
- [Historial y notas anteriores](docs/archive/)
- [Avisos de terceros](THIRD_PARTY_NOTICES.md)
