import { router } from './router.js';
import { renderApp } from './ui.js';
import { ensureBackground } from './ui/ensureBackground.js';
import { store } from './state/store.js';

ensureBackground();

const root = document.getElementById('app');

function showError(err) {
  // Render an on-page overlay so we can see the real failure even without console access.
  try {
    const msg = (err && err.message) || String(err);
    const stack = (err && err.stack) || '';
    document.getElementById('luxeglowsrc-error')?.remove();

    const el = document.createElement('div');
    el.id = 'luxeglowsrc-error';
    el.style.position = 'fixed';
    el.style.inset = '0';
    el.style.zIndex = '9999';
    el.style.background = 'rgba(0,0,0,0.85)';
    el.style.color = '#f4f4f7';
    el.style.padding = '18px';
    el.style.overflow = 'auto';

    el.innerHTML = `
      <div style="max-width:860px;margin:60px auto;">
        <div style="font-family:Playfair Display, serif;font-size:28px;font-weight:900; color:rgba(214,178,94,0.98)">LuxeGlow failed to start</div>
        <div style="margin-top:10px;line-height:1.6;color:rgba(244,244,247,0.9)">
          <div style="font-weight:800">Error:</div>
          <pre style="white-space:pre-wrap;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);padding:12px;border-radius:16px;margin-top:8px;">${msg}</pre>
          ${stack ? `<pre style="white-space:pre-wrap;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.10);padding:12px;border-radius:16px;margin-top:10px;max-height:320px;overflow:auto">${stack}</pre>` : ''}
        </div>
        <div style="margin-top:14px;font-size:13px;opacity:0.85">
          Tip: If you opened via file://, ES modules may not run. Try a local server.
        </div>
      </div>
    `;

    document.body.appendChild(el);
  } catch {
    // ignore secondary failures
  }
}

function bootstrap() {
  try {
    renderApp(root, router, store);
  } catch (err) {
    showError(err);
    throw err;
  }
}

window.addEventListener('popstate', () => {
  try {
    renderApp(root, router, store);
  } catch (err) {
    showError(err);
  }
});

window.addEventListener('error', (e) => {
  showError(e.error || e.message || e);
});

window.addEventListener('unhandledrejection', (e) => {
  showError(e.reason || e);
});

try {
  router.navigateFromLocation();
  bootstrap();
} catch (err) {
  showError(err);
}


