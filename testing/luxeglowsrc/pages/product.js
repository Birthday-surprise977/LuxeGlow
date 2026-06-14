import { renderLayout } from '../ui/layout.js';
import { formatMoney } from '../ui/utils/money.js';

export function renderProduct(root, ctx, store, router) {
  const id = ctx.params.id;
  const product = store.products.find((p) => p.id === String(id));

  renderLayout(root, { title: product ? product.name : 'Product' }, () => {
    if (!product) {
      return `
        <div class="page fade-in"><div class="container">
          <div class="card" style="padding:18px; border-radius:22px;">
            <div style="font-family:Playfair Display, serif; font-size:22px; font-weight:800;">Product not found</div>
            <div class="small" style="margin-top:8px;">The catalog link may be outdated.</div>
            <div style="height:14px"></div>
            <button class="btn gold" data-nav="/shop">Back to Shop</button>
          </div>
        </div></div>
      `;
    }

    const main = product.images.main;
    const gallery = product.images.gallery;
    const wished = store.isWished(product.id);

    return `
      <div class="page fade-in">
        <div class="container">
          <div class="section-title" style="margin-top:0;">
            <h3>${product.category}</h3>
            <p>Supplier Source included</p>
          </div>

          <div class="product-page">
            <div class="gallery">
              <div class="thumbs">
                ${gallery
                  .slice(0, 4)
                  .map(
                    (src) => `
                      <button class="thumb" style="cursor:pointer; padding:0" data-img="${src}">
                        <img src="${src}" alt="${product.name}" />
                      </button>
                    `
                  )
                  .join('')}
              </div>
              <div class="hero-img">
                <img id="main-img" src="${main}" alt="${product.name}" />
              </div>
            </div>

            <div class="card" style="padding:18px; border-radius:22px;">
              <div style="display:flex; justify-content:space-between; gap:12px; align-items:flex-start;">
                <div>
                  <div class="kicker" style="margin-bottom:8px;">LuxeGlow Dropship</div>
                  <div style="font-family:Playfair Display, serif; font-size:30px; font-weight:800; line-height:1.1;">${product.name}</div>
                  <div style="margin-top:10px; color:rgba(214,178,94,0.98); font-weight:950; font-size:22px;">${formatMoney(product.price)}</div>
                </div>
                <div style="text-align:right">
                  <span class="pill">${product.scarcity.label}</span>
                  <div class="small" style="margin-top:8px">${product.scarcity.remaining} remaining (demo)</div>
                </div>
              </div>

              <div class="sep"></div>

              <div class="note">${product.description}</div>

              <div style="height:12px"></div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                ${product.highlights.map((h) => `<span class="pill dim">${h}</span>`).join('')}
              </div>

              <div style="height:16px"></div>

              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <button class="btn gold" id="buy-now">Buy Now</button>
                <button class="btn" id="add-to-cart">Add to Cart</button>
              </div>

              <div style="height:10px"></div>

              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <button class="btn ghost" id="wishlist" style="border-color: rgba(214,178,94,0.22)">
                  ${wished ? '❤️ Wishlisted' : '♡ Add to Wishlist'}
                </button>
                <a class="btn" href="${product.supplier.url}" target="_blank" rel="noreferrer">Supplier Source</a>
              </div>

              <div class="sep"></div>

              <div>
                <div style="font-weight:900; letter-spacing:0.2px;">Reviews</div>
                <div class="small" style="margin-top:6px;">Realistic sample feedback for UI.</div>
                <div style="height:10px"></div>
                ${product.reviews
                  .slice(0, 2)
                  .map(
                    (r) => `
                      <div class="card soft" style="padding:14px; border-radius:18px; margin-top:10px;">
                        <div style="display:flex; justify-content:space-between; gap:10px;">
                          <div style="font-weight:850">${r.author}</div>
                          <div class="pill">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
                        </div>
                        <div class="small" style="margin-top:6px">${r.text}</div>
                        <div class="small" style="margin-top:8px; opacity:0.85">${r.date}</div>
                      </div>
                    `
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <div style="height:18px"></div>

          <div class="grid" style="grid-template-columns: 1fr 1fr;">
            <div class="card" style="padding:16px; border-radius:22px;">
              <div style="font-weight:950">Supplier Source</div>
              <div class="small" style="margin-top:8px">Connected via dropshipping supplier catalog. Link is included per product.</div>
              <div style="height:10px"></div>
              <a class="btn gold" href="${product.supplier.url}" target="_blank" rel="noreferrer" style="display:inline-block;">${product.supplier.type} • Open listing</a>
            </div>
            <div class="card" style="padding:16px; border-radius:22px;">
              <div style="font-weight:950">Luxury Notes</div>
              <div class="small" style="margin-top:8px">Price & availability are demo values. Real dropshipping may vary by supplier.</div>
              <div style="height:10px"></div>
              <div class="track-steps">
                <div class="step done"><div class="t">Order Placed</div><div class="d">Checkout confirmation UI</div></div>
                <div class="step"><div class="t">Supplier Fulfillment</div><div class="d">Dropship sourcing workflow</div></div>
                <div class="step"><div class="t">Tracking Update</div><div class="d">Order tracking page</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }, {
    afterRender: () => {
      const mainImg = root.querySelector('#main-img');
      root.querySelectorAll('[data-img]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const src = btn.getAttribute('data-img');
          mainImg.src = src;
        });
      });

      root.querySelector('#add-to-cart')?.addEventListener('click', () => {
        store.addToCart(product.id, 1);
        store.state && store.persist?.();
        router.navigate('/cart');
      });

      root.querySelector('#buy-now')?.addEventListener('click', () => {
        store.addToCart(product.id, 1);
        router.navigate('/checkout');
      });

      root.querySelector('#wishlist')?.addEventListener('click', () => {
        store.toggleWishlist(product.id);
        router.navigate(`/product/${product.id}`);
      });
    }
  });
}

