# Repository guide

## Where files belong

- Keep `manifest.json` at the repository root. Extension source belongs under `src/`, grouped by role: `background/`, `bridges/`, `content/`, `popup/`, and `toa/`. Update the manifest and injection paths when moving an entry point.
- Put extension artwork in `assets/`; browser icons live in `assets/icons/`.
- Put device lookup data in `data/`.
- Keep the OCR page and models in `ocr/`; vendor distributions stay under `ocr/vendor/`. Preserve their license files.
- Keep test-only pages, local chat fixtures, and sample photos in `simulator/`. Never add real customer data.
- Put maintained user guides in `docs/guides/`; move superseded release notes to `docs/archive/`.
- Keep the project license in root `LICENSE` so repository hosts detect it. Third-party license texts live under `licenses/third-party/`, with a root index in `THIRD_PARTY_NOTICES.md`.

## Extension entry points

Chrome and Edge resolve paths in `manifest.json` and `chrome.scripting` from the extension root. The manifest and service worker point to files inside `src/`; supporting images and data remain in root-level `assets/` and `data/`.
