// Popup: control Activo / No activo de la pestaña
document.addEventListener('DOMContentLoaded', () => {
  const statusBanner = document.getElementById('status-banner');
  const statusText = document.getElementById('status-text');
  const btnSetActive = document.getElementById('btn-set-active');
  const btnSetInactive = document.getElementById('btn-set-inactive');
  const hintText = document.getElementById('hint-text');
  const versionSpan = document.querySelector('.version');
  if (versionSpan && chrome?.runtime?.getManifest) {
    try {
      versionSpan.innerText = 'v' + chrome.runtime.getManifest().version;
    } catch (e) {}
  }

  let currentTabId = null;
  let isTabActive = true;

  function updateUI(active) {
    isTabActive = active;
    if (active) {
      statusBanner.className = 'status-banner active';
      statusText.innerText = 'ACTIVO';
      btnSetActive.classList.add('selected');
      btnSetInactive.classList.remove('selected');
      hintText.innerText = 'Módulo activo en esta pestaña.';
    } else {
      statusBanner.className = 'status-banner inactive';
      statusText.innerText = 'NO ACTIVO';
      btnSetInactive.classList.add('selected');
      btnSetActive.classList.remove('selected');
      hintText.innerText = 'Módulo desactivado en esta pestaña.';
    }
  }

  function applyStateToTab(active) {
    updateUI(active);
    if (!currentTabId) return;

    chrome.tabs.sendMessage(currentTabId, { type: 'SET_TAB_STATUS', active }, (res) => {
      if (res?.profileLoading) {
        updateUI(false);
        hintText.innerText = 'Shyrley está cargando el perfil en Laraigo. Intenta en un momento.';
        return;
      }
      if (chrome.runtime.lastError || !res) {
        // Fallback por si la pestaña no se había recargado aún
        if (chrome.scripting) {
          chrome.scripting.executeScript({
            target: { tabId: currentTabId },
            func: (shouldBeActive) => {
              sessionStorage.setItem('shyrley_tab_disabled', shouldBeActive ? 'false' : 'true');
              const mainWidget = document.getElementById('shyrley-copilot-container');
              const miniPill = document.getElementById('shyrley-disabled-pill');
              if (mainWidget) mainWidget.style.display = shouldBeActive ? 'block' : 'none';
              if (miniPill) miniPill.style.display = shouldBeActive ? 'none' : 'flex';
            },
            args: [active]
          }).catch(() => {});
        }
      }
    });
  }

  // Consultar el estado actual de la pestaña activa
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const activeTab = tabs && tabs[0];
    if (!activeTab || !activeTab.id) {
      hintText.innerText = 'Abre una pestaña de Laraigo primero.';
      return;
    }

    currentTabId = activeTab.id;

    chrome.tabs.sendMessage(currentTabId, { type: 'GET_TAB_STATUS' }, (res) => {
      if (!chrome.runtime.lastError && res && typeof res.active === 'boolean') {
        updateUI(res.active);
        if (res.profileLoading) hintText.innerText = 'Shyrley está cargando el perfil en Laraigo. Intenta en un momento.';
      } else if (chrome.scripting) {
        chrome.scripting.executeScript({
          target: { tabId: currentTabId },
          func: () => sessionStorage.getItem('shyrley_tab_disabled') !== 'true'
        }).then((results) => {
          if (results && results[0]) {
            updateUI(Boolean(results[0].result));
          }
        }).catch(() => {});
      }
    });
  });

  // Clave de OCR.Space: se guarda solo en este navegador (chrome.storage.local), nunca en el código.
  const keyInput = document.getElementById('ocr-key'), keySave = document.getElementById('ocr-key-save'), keyMsg = document.getElementById('ocr-key-msg');
  if (keyInput && keySave) {
    chrome.storage.local.get('shyrleyOcrSpaceKey').then(v => { if (v?.shyrleyOcrSpaceKey) keyInput.placeholder = 'Clave guardada (escribe para cambiarla)'; }).catch(() => {});
    keySave.addEventListener('click', async () => {
      const value = keyInput.value.trim();
      if (value && !/^[A-Za-z0-9]{8,40}$/.test(value)) { keyMsg.innerText = 'La clave debe tener de 8 a 40 letras o números.'; return; }
      if (value) await chrome.storage.local.set({ shyrleyOcrSpaceKey: value });
      else await chrome.storage.local.remove('shyrleyOcrSpaceKey');
      keyInput.value = '';
      keyMsg.innerText = value ? 'Clave guardada.' : 'Clave borrada. El escaneo vuelve a ser solo local.';
    });
  }

  btnSetActive.addEventListener('click', () => {
    applyStateToTab(true);
  });

  btnSetInactive.addEventListener('click', () => {
    applyStateToTab(false);
  });

  statusBanner.style.cursor = 'pointer';
  statusBanner.addEventListener('click', () => {
    applyStateToTab(!isTabActive);
  });
});
