import { renderLayout } from '../ui/layout.js';
import { formatMoney } from '../ui/utils/money.js';

export function renderConfirmation(root, ctx, store, router) {
  renderLayout(root, { title: 'Order Confirmation — LuxeGlow' }, () => {
    const order = store.state.lastOrder;
    if (!order) {
      return `
        <div class="page fade-in"><div class="container">
          <div class="card" style="padding:18px; border-radius:22px;">
            <div style="font-family:Playfair Display, serif; font-size:22px; font-weight:800;">No recent order found</div>
            <div class="small" style="margin-top:8px">Place an order to see confirmation & tracking.</div>
            <div style="height:14px"></div>
            <button class="btn gold" data-nav="/shop">Shop LuxeGlow</button>
          </div>
        </div></div>
      `;
    }

    const items = Object.entries(order.items || {})
      .map(([id, qty]) => {
        const p = store.products.find((x) => x.id === id);
        return p ? { p, qty } : null;
      })
      .filter(Boolean);

    const subtotal = items.reduce((sum, it) => sum + it.p.price * it.qty, 0);
    const shipping = subtotal > 140 ? 0 : subtotal * 0.06;
    const tax = subtotal * 0.085;
    const total = subtotal + shipping + tax;

    return `
      <div class="page fade-in">
        <div class="container">
          <div class="section-title" style="margin-top:0;">
            <h3>Order Confirmation</h3>
            <p>Luxury checkout simulation</p>
          </div>

          <div class="grid" style="grid-template-columns: 1.1fr 0.9fr;">
            <div class="card" style="padding:18px; border-radius:22px;">
              <div class="kicker">LuxeGlow • Payment Approved</div>
              <div style="font-family:Playfair Display, serif; font-size:32px; font-weight:900; margin-top:8px;">Thank you—your order is confirmed</div>
              <div class="small" style="margin-top:10px; line-height:1.6">Order ID: <span style="color:rgba(214,178,94,0.98); font-weight:900">${order.id}</span></div>

              <div style="height:14px"></div>
              <div class="card soft" style="padding:14px; border-radius:18px;">
                <div style="font-weight:950">Next steps</div>
                <div class="small" style="margin-top:6px">We’ll generate tracking updates shortly (demo).</div>
                <div style="height:12px"></div>
                <div class="track-steps">
                  <div class="step done"><div class="t">Confirmed</div><div class="d">We’ve received your request</div></div>
                  <div class="step"><div class="t">Sourcing</div><div class="d">Supplier packaging in progress</div></div>
                  <div class="step"><div class="t">Shipping</div><div class="d">Tracking active soon</div></div>
                </div>
              </div>

              <div style="height:14px"></div>
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <button class="btn gold" data-nav="/order/tracking">Track Order</button>
                <button class="btn" data-nav="/shop">Continue Shopping</button>
              </div>
            </div>

            <div class="card" style="padding:18px; border-radius:22px; height:fit-content;">
              <div style="font-weight:950">Order Summary</div>
              <div class="sep"></div>
              <div class="small">Items</div>
              <div style="height:8px"></div>
              ${items
                .map((it) => `<div class="small" style="display:flex; justify-content:space-between; gap:10px; margin-top:8px"><span>${it.p.name} × ${it.qty}</span><span>${formatMoney(it.p.price * it.qty)}</span></div>`)
                .join('')}
              <div style="height:12px"></div>
              <div class="sep"></div>
              <div class="small" style="display:flex; justify-content:space-between; gap:10px; margin-top:8px"><span>Total</span><span style="color:rgba(214,178,94,0.98); font-weight:900">${formatMoney(total)}</span></div>
              <div class="small" style="margin-top:10px">Mock delivery timeline: 2–7 business days.</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }, {
    afterRender: () => {
      root.querySelectorAll('[data-nav]').forEach((btn) => btn.addEventListener('click', () => router.navigate(btn.getAttribute('data-nav'))));
    }
  });
}

