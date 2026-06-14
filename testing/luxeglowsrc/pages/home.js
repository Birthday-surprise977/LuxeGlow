import { renderLayout } from '../ui/layout.js';
import { ProductGrid } from '../ui/components/productGrid.js';

export function renderHome(root, ctx, store, router) {
  renderLayout(root, { title: 'LuxeGlow' }, () => {
    const products = store.products;
    const featured = products.slice(0, 8);
    const trending = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 8);

    return `
      <div class="page fade-in">
        <section class="hero">
          <div class="container hero-grid">
            <div class="hero-card card">
              <div class="kicker">Luxury Fashion & Jewelry • Dropship Sourced</div>
              <h2>Glow in Black. <span style="color:rgba(214,178,94,0.98)">Crafted for the spotlight.</span></h2>
              <p>Curated rings, necklaces, watches, streetwear, and accessories—connected to trusted suppliers. No inventory, just effortless luxury.</p>
              <div class="hero-actions">
                <button class="btn gold" data-nav="/shop">Shop Collection</button>
                <button class="btn ghost" data-nav="/order/tracking">Track an Order</button>
              </div>
              <div class="sep"></div>
              <div class="grid" style="grid-template-columns: repeat(3, minmax(0, 1fr)); gap:12px;">
                <div class="card soft" style="padding:12px; border-radius:16px;">
                  <div class="pill">USD Pricing</div>
                  <div class="small" style="margin-top:8px;">Transparent totals in checkout.</div>
                </div>
                <div class="card soft" style="padding:12px; border-radius:16px;">
                  <div class="pill">Supplier Source</div>
                  <div class="small" style="margin-top:8px;">Every product links to AliExpress / Alibaba / CJ.</div>
                </div>
                <div class="card soft" style="padding:12px; border-radius:16px;">
                  <div class="pill">Limited Luxury</div>
                  <div class="small" style="margin-top:8px;">Scarcity labels to match real-world dropshipping.</div>
                </div>
              </div>
            </div>

            <div class="hero-card card" style="padding:18px;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:14px;">
                <div>
                  <div class="kicker" style="margin-bottom:8px;">Featured Collections</div>
                  <div style="font-family:Playfair Display, serif; font-size:20px; font-weight:700;">Jewelry • Streetwear • Accessories</div>
                </div>
                <div class="logo" aria-hidden="true"></div>
              </div>
              <div class="sep"></div>
              <div class="note">Signature picks with a premium feel—hover to reveal details.</div>
              <div style="height:14px"></div>
              <div class="grid" style="grid-template-columns:1fr;">
                ${featured
                  .slice(0, 4)
                  .map((p) => `
                    <div class="product" style="padding:10px; display:flex; gap:12px; align-items:center;">
                      <div style="width:74px; height:58px; border-radius:14px; overflow:hidden; border:1px solid rgba(255,255,255,0.12); background:rgba(255,255,255,0.03)">
                        <img src="${p.images.main}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover" />
                      </div>
                      <div style="flex:1; min-width:0">
                        <div style="font-weight:700; font-size:12px; line-height:1.3;">${p.name}</div>
                        <div style="color:rgba(214,178,94,0.98); font-weight:900; font-size:13px; margin-top:6px;">$${p.price.toFixed(2)}</div>
                      </div>
                      <div>
                        <span class="pill">${p.scarcity.label}</span>
                      </div>
                    </div>
                  `)
                  .join('')}
              </div>
            </div>
          </div>
        </section>

        <div class="container">
          <div class="section-title">
            <h3>Trending right now</h3>
            <p>Luxury picks based on popularity</p>
          </div>
          <div id="trending-grid"></div>

          <div class="section-title" style="margin-top:34px;">
            <h3>Testimonials</h3>
            <p>Realistic review excerpts</p>
          </div>
          <div class="grid" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
            <div class="card" style="padding:16px; border-radius:20px;">
              <div style="font-family:Playfair Display, serif; font-size:18px; font-weight:700;">“Luxury in every detail.”</div>
              <div class="small" style="margin-top:10px;">The finishing and fit felt far beyond the price. I’d buy again.</div>
              <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center;">
                <span class="pill dim">A. Laurent</span>
                <span class="pill">★★★★★</span>
              </div>
            </div>
            <div class="card" style="padding:16px; border-radius:20px;">
              <div style="font-family:Playfair Display, serif; font-size:18px; font-weight:700;">“The glow is unreal.”</div>
              <div class="small" style="margin-top:10px;">Fast, elegant, and the tracking page looks professional.</div>
              <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center;">
                <span class="pill dim">M. Chen</span>
                <span class="pill">★★★★☆</span>
              </div>
            </div>
            <div class="card" style="padding:16px; border-radius:20px;">
              <div style="font-family:Playfair Display, serif; font-size:18px; font-weight:700;">“Premium dropshipping experience.”</div>
              <div class="small" style="margin-top:10px;">Great UI, clean checkout, and the supplier source is a nice touch.</div>
              <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center;">
                <span class="pill dim">S. Rivera</span>
                <span class="pill">★★★★★</span>
              </div>
            </div>
          </div>

          <div class="section-title" style="margin-top:34px;">
            <h3>Newsletter</h3>
            <p>Limited drops • new jewelry + fashion</p>
          </div>
          <form id="newsletter" class="card" style="padding:16px; border-radius:22px;">
            <div class="note">Get early access to limited luxury releases. No spam—only glow.</div>
            <div style="height:12px"></div>
            <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
              <input name="email" placeholder="Email address" style="flex:1; min-width:240px" />
              <button type="submit" class="btn gold" style="min-width:160px">Subscribe</button>
            </div>
            <div class="small" id="newsletter-msg" style="margin-top:10px; display:none"></div>
          </form>
        </div>

      </div>
    `;
  }, { afterRender: () => {
    document.getElementById('trending-grid')?.replaceWith(ProductGrid({
      products: store.products.sort((a,b)=>b.popularity-a.popularity).slice(0, 16),
      store,
      router,
      options: { compact: true, containerId: 'trending-grid' }
    }));

    // nav bindings
    root.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => router.navigate(btn.getAttribute('data-nav')));
    });

    const form = root.querySelector('#newsletter');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = root.querySelector('#newsletter-msg');
      msg.style.display = 'block';
      msg.textContent = 'Subscribed successfully. Welcome to LuxeGlow.';
      msg.className = 'small';
      setTimeout(() => (msg.style.display = 'none'), 3500);
      form.reset();
    });
  }});
}

