import { formatMoney } from '../utils/money.js';

export function ProductGrid({ products, store, router, options = {} }) {
  const compact = Boolean(options.compact);
  const containerId = options.containerId;

  const el = document.createElement('div');
  if (containerId) el.id = containerId;

  el.innerHTML = `
    <div class="grid products" style="margin-top:6px;">
      ${products
        .slice(0, 28)
        .map((p) => {
          const wished = store.isWished(p.id);
          const low = p.scarcity.remaining <= 8;
          const limitedText = low ? `${p.scarcity.label} • ${p.scarcity.remaining} left` : p.scarcity.label;

          return `
            <div class="product card" style="padding:${compact ? '10px' : '12px'};">
              <a href="/product/${p.id}" data-nav="/product/${p.id}">
                <div class="product-media">
                  <img src="${p.images.main}" alt="${p.name}" />
                </div>
              </a>

              <div class="product-top">
                <div style="flex:1; min-width:0">
                  <div class="product-name" title="${p.name}">${p.name}</div>
                  <div class="small" style="margin-top:6px;">${p.category}</div>
                </div>
                <div style="text-align:right">
                  <div class="product-price">${formatMoney(p.price)}</div>
                  <div style="height:6px"></div>
                  <span class="pill" style="white-space:nowrap">${limitedText}</span>
                </div>
              </div>

              <div class="product-actions">
                <button class="btn gold" data-add="${p.id}">${store.state.cart[String(p.id)] ? 'Add another' : 'Add to Cart'}</button>
                <button class="btn" data-wish="${p.id}">${wished ? '❤️' : '♡'}</button>
              </div>

              <div class="small" style="margin-top:8px">Supplier: <span style="color:rgba(214,178,94,0.98)">${p.supplier.type}</span></div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;

  // bind actions
  el.querySelectorAll('[data-add]').forEach((b) => {
    b.addEventListener('click', (e) => {
      const id = b.getAttribute('data-add');
      store.addToCart(id, 1);
      // update badge count by re-rendering via popstate
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
  });
  el.querySelectorAll('[data-wish]').forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.getAttribute('data-wish');
      store.toggleWishlist(id);
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
  });

  // allow navigation anchors to work as router
  el.querySelectorAll('a[data-nav]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      router.navigate(a.getAttribute('data-nav'));
    });
  });

  return el;
}

