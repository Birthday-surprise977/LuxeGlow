import { renderLayout } from '../ui/layout.js';
import { ProductGrid } from '../ui/components/productGrid.js';

export function renderShop(root, ctx, store, router) {
  renderLayout(root, { title: 'Shop — LuxeGlow' }, () => {
    const cats = Array.from(new Set(store.products.map((p) => p.category))).slice(0, 12);

    return `
      <div class="page fade-in">
        <div class="container">
          <div class="section-title" style="margin-top:6px;">
            <h3>Shop</h3>
            <p>Search + filter luxury catalog</p>
          </div>

          <div class="card" style="padding:16px; border-radius:22px;">
            <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:flex-end;">
              <div class="field" style="flex:1; min-width:260px">
                <label>Search</label>
                <input id="search" placeholder="Search rings, necklaces, streetwear…" value="" />
              </div>
              <div class="field" style="min-width:220px">
                <label>Category</label>
                <select id="category">
                  <option value="">All categories</option>
                  ${cats.map((c) => `<option value="${c}">${c}</option>`).join('')}
                </select>
              </div>
              <div class="field" style="min-width:220px">
                <label>Sort</label>
                <select id="sort">
                  <option value="pop">Trending</option>
                  <option value="price_asc">Price: Low → High</option>
                  <option value="price_desc">Price: High → Low</option>
                  <option value="new">New arrivals (demo)</option>
                </select>
              </div>
            </div>

            <div style="height:12px"></div>

            <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:flex-end;">
              <div class="field" style="min-width:220px">
                <label>Min price (USD)</label>
                <input id="minPrice" type="number" min="0" step="0.01" value="0" />
              </div>
              <div class="field" style="min-width:220px">
                <label>Max price (USD)</label>
                <input id="maxPrice" type="number" min="0" step="0.01" value="250" />
              </div>
              <div class="field" style="min-width:220px">
                <label>Availability</label>
                <select id="availability">
                  <option value="">All</option>
                  <option value="limited">Limited / Last pieces</option>
                  <option value="low">Scarcity (≤ 8 remaining)</option>
                </select>
              </div>
            </div>
          </div>

          <div style="height:14px"></div>
          <div class="section-title" style="margin:0 0 14px;">
            <h3 id="results-title">Results</h3>
            <p id="results-meta"></p>
          </div>

          <div id="product-grid"></div>
        </div>
      </div>
    `;
  }, {
    afterRender: () => {
      const gridEl = root.querySelector('#product-grid');
      const titleEl = root.querySelector('#results-title');
      const metaEl = root.querySelector('#results-meta');

      const searchEl = root.querySelector('#search');
      const categoryEl = root.querySelector('#category');
      const sortEl = root.querySelector('#sort');
      const minEl = root.querySelector('#minPrice');
      const maxEl = root.querySelector('#maxPrice');
      const availEl = root.querySelector('#availability');

      function apply() {
        const q = (searchEl.value || '').trim().toLowerCase();
        const category = categoryEl.value;
        const sort = sortEl.value;
        const minPrice = Number(minEl.value || 0);
        const maxPrice = Number(maxEl.value || 999999);
        const availability = availEl.value;

        let list = [...store.products];
        if (category) list = list.filter((p) => p.category === category);
        if (Number.isFinite(minPrice)) list = list.filter((p) => p.price >= minPrice);
        if (Number.isFinite(maxPrice)) list = list.filter((p) => p.price <= maxPrice);
        if (q) {
          list = list.filter((p) => {
            const hay = `${p.name} ${p.category} ${p.supplier.type}`.toLowerCase();
            return hay.includes(q);
          });
        }
        if (availability === 'limited') {
          list = list.filter((p) => p.scarcity.label.toLowerCase().includes('limited') || p.scarcity.label.toLowerCase().includes('last'));
        } else if (availability === 'low') {
          list = list.filter((p) => p.scarcity.remaining <= 8);
        }

        if (sort === 'pop') list.sort((a, b) => b.popularity - a.popularity);
        if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
        if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
        if (sort === 'new') list.sort((a, b) => (b.id % 100) - (a.id % 100));

        titleEl.textContent = `Results (${list.length})`;
        metaEl.textContent = 'Instant filtering • Luxus UI';

        gridEl.innerHTML = '';
        gridEl.appendChild(
          gridEl.ownerDocument.createElement('div')
        );
        gridEl.appendChild(ProductGrid({ products: list, store, router, options: { compact: false } }));
      }

      [searchEl, categoryEl, sortEl, minEl, maxEl, availEl].forEach((el) => {
        el.addEventListener('input', apply);
        el.addEventListener('change', apply);
      });

      apply();
    }
  });
}

