import { renderLayout } from '../ui/layout.js';

export function renderAbout(root, ctx, store, router) {
  renderLayout(root, { title: 'About — LuxeGlow' }, () => {
    return `
      <div class="page fade-in">
        <div class="container">
          <div class="section-title" style="margin-top:0;">
            <h3>About LuxeGlow</h3>
            <p>Luxury story • dropshipping sourcing</p>
          </div>

          <div class="grid" style="grid-template-columns: 1.1fr 0.9fr; gap:14px;">
            <div class="card" style="padding:18px; border-radius:22px;">
              <div class="kicker">Luxury Black • Gold Ethos</div>
              <div style="font-family:Playfair Display, serif; font-size:30px; font-weight:900; margin-top:8px;">A curated glow, designed to feel expensive.</div>
              <div class="small" style="margin-top:12px; line-height:1.7; font-size:13.5px">
                LuxeGlow is built around a simple idea: luxury should be effortless.
                We curate jewelry, streetwear, and accessories with supplier-linked availability.
                That means no inventory overhead—just premium presentation, clear supplier source references,
                and a checkout experience that looks like a modern fashion house.
              </div>
              <div class="sep"></div>
              <div class="note">What you’ll love:</div>
              <div style="height:10px"></div>
              <div style="display:flex; gap:8px; flex-wrap:wrap;">
                <span class="pill dim">Glassy UI + subtle glow</span>
                <span class="pill dim">Wishlist + instant search</span>
                <span class="pill dim">Scarcity labels</span>
                <span class="pill dim">Stripe-style mock checkout</span>
              </div>
            </div>

            <div class="card" style="padding:18px; border-radius:22px;">
              <div style="font-weight:950">How dropshipping works (demo)</div>
              <div class="small" style="margin-top:8px; line-height:1.6">Each product includes a “Supplier Source” listing link. Fulfillment happens at the supplier once you place an order.</div>
              <div style="height:14px"></div>
              <div class="track-steps">
                <div class="step done"><div class="t">Choose</div><div class="d">Browse the Luxe catalog</div></div>
                <div class="step done"><div class="t">Checkout</div><div class="d">Mock payment + validation</div></div>
                <div class="step"><div class="t">Fulfill</div><div class="d">Supplier ships to you</div></div>
              </div>
              <div style="height:14px"></div>
              <button class="btn gold" data-nav="/shop" style="width:100%">Explore Products</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }, { afterRender: () => root.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => router.navigate(b.getAttribute('data-nav')))) });
}

