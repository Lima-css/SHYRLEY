# Testing SHYRLEY

## Browser extension

1. Load the repository root as an unpacked extension in Chrome or Edge.
2. Use a test Laraigo session and verify the ticket workflow, templates, authorization codes, and panel controls.
3. For OCR, use the sample photos in `simulator/samples/ocr-chat/` or a test chat image. Cloud OCR sends the selected image to OCR.Space; see the privacy note in the root README.

## Local simulator

The simulator uses a saved page fixture and synthetic ticket data. It does not connect to Laraigo, Oracle TOA, or SAC. Start a local server from the repository root:

```bash
python -m http.server 8765 --bind 127.0.0.1
```

Open <http://127.0.0.1:8765/simulator/simulador.html>. The OCR test harness only runs on localhost. Select **Restablecer** in the simulator to clear its test form and reload the page.

The basic, self-contained mock page is `simulator/simulador_basico.html`.
