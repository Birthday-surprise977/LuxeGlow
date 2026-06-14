import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { attachGlobalHandlers } from './utils/globalHandlers.js';

export function renderLayout(root, meta, bodyFn, { afterRender } = {}) {
  root.innerHTML = '';

  const header = document.createElement('div');
  const footer = document.createElement('div');
  header.innerHTML = renderHeader();
  footer.innerHTML = renderFooter();

  // Pages include their own internal container/layout.
  root.innerHTML = `
    ${header.innerHTML}
    <main id="main">${bodyFn()}</main>
    ${footer.innerHTML}
  `;

  if (meta?.title) document.title = meta.title;

  attachGlobalHandlers(root);
  afterRender?.();
}


