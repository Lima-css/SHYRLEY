# SHYRLEY

Extensión de Chrome y Edge (Manifest V3) para la gestión de tickets en Claro Laraigo: plantillas por Servicio y Submotivo, escaneo OCR de etiquetas, códigos de autorización y cierre manual o temporizado.

## ✨ Funciones

- Plantillas por combinación de Servicio y Submotivo, con editor integrado.
- Envío y copia de la plantilla, con aviso de 3 minutos.
- Escaneo OCR de serie y MAC desde una captura del chat o de la etiqueta del equipo.
- Autocompletado de equipos (EMTA, ONT, deco, repetidor) y derivación PEXT.
- Códigos de autorización con secuencia diaria y ajuste manual del contador.
- Convertidor EMTA (C MAC → MTA y WAN) e historial SAC en solo consulta.
- Cierre con confirmación, o automático tras el temporizador.

## 📦 Instalación

1. Descarga el proyecto con **Code → Download ZIP** y extrae el archivo, o clona el repositorio.
2. Abre `chrome://extensions` (Chrome) o `edge://extensions` (Edge).
3. Activa **Modo de desarrollador**.
4. Elige **Cargar descomprimida** y selecciona la carpeta que contiene `manifest.json`.
5. Abre Laraigo con una sesión autorizada y completa tu nombre y código de asesor la primera vez.

## 🧪 Pruebas

Antes de usarla en un entorno real, prueba el flujo en el simulador local (`simulador.html`) con datos de prueba.

## ⚠️ Compatibilidad

No la uses junto con otra extensión que responda o cierre los mismos tickets.
