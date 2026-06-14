import { renderLayout } from '../ui/layout.js';

function computeProgress(order) {
  if (!order) return { steps: [false, false, false], status: 'No order found' };
  const ageMin = (Date.now() - order.createdAt) / 60000;
  // Demo progression over time
  // 0-2 min: confirmed
  // 2-6 min: sourcing
  // 6-12 min: shipping
  let idx = 0;
  if (ageMin > 2) idx = 1;
  if (ageMin > 6) idx = 2;
  const steps = [true, idx >= 1, idx >= 2];
  const status = idx === 0 ? 'processing' : idx === 1 ? 'sourcing' : 'shipping';
  return { steps, status };
}

export function renderTracking(root, ctx, store, router) {
  renderLayout(root, { title: 'Order Tracking — LuxeGlow' }, () => {
    const order = store.state.lastOrder;
    const progress = computeProgress(order);

    return `
      <div class="page fade-in">
        <div class="container">
          <div class="section-title" style="margin-top:0;">
            <h3>Order Tracking</h3>
            <p>Fake but realistic tracking UI</p>
          </div>

          <div class="grid" style="grid-template-columns: 1.05fr 0.95fr; align-items:start;">
            <div class="card" style="padding:18px; border-radius:22px;">
              <div class="kicker">LuxeGlow Logistics</div>
              <div style="font-family:Playfair Display, serif; font-size:30px; font-weight:900; margin-top:8px;">${order ? `Tracking for ${order.id}` : 'No recent order'}</div>
              <div class="small" style="margin-top:10px; line-height:1.6">Status: <span style="color:rgba(214,178,94,0.98); font-weight:900">${progress.status}</span></div>

              <div style="height:14px"></div>
              <div class="track-steps">
                <div class="step ${progress.steps[0] ? 'done' : ''}"><div class="t">Confirmed</div><div class="d">Order accepted</div></div>
                <div class="step ${progress.steps[1] ? 'done' : ''}"><div class="t">Sourcing</div><div class="d">Supplier preparing</div></div>
                <div class="step ${progress.steps[2] ? 'done' : ''}"><div class="t">Shipping</div><div class="d">Carrier picked up</div></div>
              </div>

              <div class="sep"></div>
              <div class="small">Tracking events (demo):</div>
              <div style="height:10px"></div>
              <div class="card soft" style="padding:14px; border-radius:18px;">
                <div class="small">• Package labeled: <b>${order ? new Date(order.createdAt + 1000 * 60 * 1).toLocaleString() : '—'}</b></div>
                <div class="small" style="margin-top:6px">• In transit: <b>${progress.steps[2] ? new Date(order.createdAt + 1000 * 60 * 7).toLocaleString() : 'Pending…'}</b></div>
                <div class="small" style="margin-top:6px">• Estimated delivery: <b>${order ? new Date(order.createdAt + 1000 * 60 * 24).toLocaleDateString() : '—'}</b></div>
              </div>

              <div style="height:14px"></div>
              <button class="btn" data-nav="/shop">Back to LuxeGlow</button>
            </div>

            <div class="card" style="padding:18px; border-radius:22px;">
              <div style="font-weight:950">Need help?</div>
              <div class="small" style="margin-top:8px; line-height:1.6">Support can assist with delivery expectations for dropshipping orders.</div>
              <div style="height:14px"></div>
              <div class="card soft" style="padding:14px; border-radius:18px;">
                <div style="font-weight:900">Support</div>
                <div class="small" style="margin-top:6px">Email: support@luxeglow.example</div>
                <div class="small">Hours: Mon–Fri • 9am–6pm</div>
              </div>
              <div style="height:14px"></div>
              <button class="btn gold" data-nav="/contact" style="width:100%">Contact Support</button>

              <div style="height:10px"></div>
              <div class="small">Tip: refresh page to see the demo status progress over time.</div>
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

