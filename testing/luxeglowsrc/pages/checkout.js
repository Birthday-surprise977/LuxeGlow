import { renderLayout } from '../ui/layout.js';
import { formatMoney } from '../ui/utils/money.js';
import { validateCheckout } from '../ui/utils/checkoutValidation.js';

export function renderCheckout(root, ctx, store, router) {
  renderLayout(root, { title: 'Checkout — LuxeGlow' }, () => {
    const items = Object.entries(store.state.cart)
      .map(([id, qty]) => ({ product: store.products.find((p) => p.id === id), qty }))
      .filter((x) => x.product);

    if (items.length === 0) {
      return `
        <div class="page fade-in"><div class="container">
          <div class="card" style="padding:18px; border-radius:22px;">
            <div style="font-family:Playfair Display, serif; font-size:22px; font-weight:800;">Checkout requires items</div>
            <div class="small" style="margin-top:8px;">Your cart is empty.</div>
            <div style="height:14px"></div>
            <button class="btn gold" data-nav="/shop">Back to Shop</button>
          </div>
        </div></div>
      `;
    }

    const subtotal = items.reduce((sum, it) => sum + it.product.price * it.qty, 0);
    const shipping = subtotal > 140 ? 0 : subtotal * 0.06;
    const tax = subtotal * 0.085;
    const total = subtotal + shipping + tax;

    return `
      <div class="page fade-in">
        <div class="container">
          <div class="section-title" style="margin-top:0;">
            <h3>Checkout</h3>
            <p>Stripe-style simulation • validation + order confirmation</p>
          </div>

          <div class="cart-grid">
            <div class="card" style="padding:16px; border-radius:22px;">
              <div style="display:flex; justify-content:space-between; gap:12px; align-items:center;">
                <div>
                  <div class="kicker">Customer details</div>
                  <div style="font-family:Playfair Display, serif; font-size:22px; font-weight:800;">Where should we deliver?</div>
                </div>
                <div class="pill">USD</div>
              </div>

              <div class="sep"></div>

              <form id="checkout-form">
                <div class="grid" style="grid-template-columns: 1fr 1fr;">
                  <div class="field"><label>Full name</label><input name="fullName" autocomplete="name" /></div>
                  <div class="field"><label>Email</label><input name="email" autocomplete="email" /></div>
                </div>

                <div style="height:12px"></div>

                <div class="field"><label>Phone (optional)</label><input name="phone" autocomplete="tel" /></div>
                <div style="height:12px"></div>

                <div class="field"><label>Address line 1</label><input name="address1" autocomplete="address-line1" /></div>
                <div style="height:12px"></div>
                <div class="field"><label>Address line 2 (optional)</label><input name="address2" autocomplete="address-line2" /></div>

                <div style="height:12px"></div>
                <div class="grid" style="grid-template-columns: 1fr 1fr;">
                  <div class="field"><label>City</label><input name="city" autocomplete="address-level2" /></div>
                  <div class="field"><label>Postal code</label><input name="postal" autocomplete="postal-code" /></div>
                </div>

                <div style="height:12px"></div>
                <div class="field"><label>Country</label><select name="country"><option value="US">United States</option><option value="CA">Canada</option><option value="GB">United Kingdom</option><option value="EU">European Union</option><option value="AU">Australia</option></select></div>

                <div class="sep"></div>

                <div style="font-weight:950">Payment (Mock)</div>
                <div class="small" style="margin-top:6px">No real payment processing—UI only.</div>

                <div style="height:10px"></div>
                <div class="field"><label>Card number</label><input name="cardNumber" placeholder="4242 4242 4242 4242" /></div>
                <div style="height:12px"></div>
                <div class="grid" style="grid-template-columns: 1fr 1fr;">
                  <div class="field"><label>Expiry</label><input name="cardExpiry" placeholder="MM/YY" /></div>
                  <div class="field"><label>CVC</label><input name="cardCvc" placeholder="123" /></div>
                </div>

                <div style="height:12px"></div>
                <div class="field"><label>Payment name</label><input name="paymentName" /></div>

                <div style="height:12px"></div>
                <div class="card soft" style="padding:14px; border-radius:18px;">
                  <div style="font-weight:900">Mock Stripe Checkout</div>
                  <div class="small" style="margin-top:6px">By clicking Place Order you accept premium delivery terms (demo).</div>
                </div>

                <div style="height:14px"></div>
                <div class="note" style="display:none" id="checkout-error"></div>
                <button class="btn gold" type="submit" style="width:100%">Place Order</button>
                <div class="small" style="margin-top:10px">After ordering, you’ll be redirected to confirmation + tracking UI.</div>
              </form>
            </div>

            <div class="card" style="padding:16px; border-radius:22px; height:fit-content;">
              <div style="font-weight:950">Order Summary</div>
              <div class="sep"></div>
              <div class="small">Items</div>
              <div style="height:8px"></div>
              ${items
                .map(
                  (it) => `
                    <div style="display:flex; justify-content:space-between; gap:10px; margin-top:8px;">
                      <div class="small" style="max-width:220px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap">${it.product.name} × ${it.qty}</div>
                      <div class="small">${formatMoney(it.product.price * it.qty)}</div>
                    </div>
                  `
                )
                .join('')}
              <div style="height:12px"></div>
              <div class="sep"></div>
              <div class="small" style="display:flex; justify-content:space-between; gap:10px; margin-top:8px"><span>Subtotal</span><span>${formatMoney(subtotal)}</span></div>
              <div class="small" style="display:flex; justify-content:space-between; gap:10px; margin-top:8px"><span>Shipping</span><span>${formatMoney(shipping)}</span></div>
              <div class="small" style="display:flex; justify-content:space-between; gap:10px; margin-top:8px"><span>Tax</span><span>${formatMoney(tax)}</span></div>
              <div class="sep"></div>
              <div style="display:flex; justify-content:space-between; gap:10px; align-items:baseline;">
                <div style="font-weight:950; font-size:14px;">Total</div>
                <div style="color:rgba(214,178,94,0.98); font-weight:1000; font-size:22px">${formatMoney(total)}</div>
              </div>

              <div style="height:12px"></div>
              <div class="small">Dropshipping sourcing can take 2–7 business days (demo).</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }, {
    afterRender: () => {
      const form = root.querySelector('#checkout-form');
      form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const data = Object.fromEntries(fd.entries());
        const items = Object.entries(store.state.cart);
        if (items.length === 0) {
          router.navigate('/shop');
          return;
        }

        const validation = validateCheckout(data);
        const errEl = root.querySelector('#checkout-error');
        if (!validation.ok) {
          errEl.style.display = 'block';
          errEl.textContent = validation.message;
          return;
        }

        // place order (demo)
        const orderId = `LG-${Math.floor(100000 + Math.random() * 900000)}`;
        store.setLastOrder({
          id: orderId,
          createdAt: Date.now(),
          status: 'processing',
          items: store.state.cart,
          total: null
        });
        store.clearCart();
        router.navigate('/order/confirmation');
      });

      root.querySelectorAll('[data-nav]').forEach((btn) => btn.addEventListener('click', () => router.navigate(btn.getAttribute('data-nav'))));
    }
  });
}

