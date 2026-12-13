# Repository guide

## Where files belong

- Keep `manifest.json` and files named by its `background`, `action`, content-script, and CSS paths at the repository root unless every manifest and injection path is deliberately updated.
- Put extension artwork in `assets/`; browser icons live in `assets/icons/`.
- Put device lookup data in `data/`.
- Keep the OCR page and models in `ocr/`; vendor distributions stay under `ocr/vendor/`. Preserve their license files.
- Keep test-only pages, local chat fixtures, and sample photos in `simulator/`. Never add real customer data.
- Put maintained user guides in `docs/guides/`; move superseded release notes to `docs/archive/`.
- Keep the project license in root `LICENSE` so repository hosts detect it. Third-party license texts live under `licenses/third-party/`, with a root index in `THIRD_PARTY_NOTICES.md`.

## Extension entry points

Chrome and Edge resolve paths in `manifest.json`, `chrome.scripting`, and runtime asset URLs from the extension root. Root-level source files are intentional entry points for this unpacked extension; the folders above group supporting assets and documentation without changing those runtime paths.
