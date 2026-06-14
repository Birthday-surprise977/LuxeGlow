import { renderLayout } from '../ui/layout.js';
import { formatMoney } from '../ui/utils/money.js';

export function renderCart(root, ctx, store, router) {
  renderLayout(root, { title: 'Cart — LuxeGlow' }, () => {
    const items = Object.entries(store.state.cart)
      .map(([id, qty]) => ({ product: store.products.find((p) => p.id === id), qty }))
      .filter((x) => x.product);

    const subtotal = items.reduce((sum, it) => sum + it.product.price * it.qty, 0);
    const shipping = subtotal > 140 ? 0 : subtotal * 0.06;
    const tax = subtotal * 0.085;
    const total = subtotal + shipping + tax;

    if (items.length === 0) {
      return `
        <div class="page fade-in"><div class="container">
          <div class="card" style="padding:18px; border-radius:22px;">
            <div style="font-family:Playfair Display, serif; font-size:22px; font-weight:800;">Your cart is empty</div>
            <div class="small" style="margin-top:8px;">Add something radiant—limited luxury drops await.</div>
            <div style="height:14px"></div>
            <button class="btn gold" data-nav="/shop">Shop LuxeGlow</button>
          </div>
        </div></div>
      `;
    }

    return `
      <div class="page fade-in">
        <div class="container">
          <div class="section-title" style="margin-top:0;">
            <h3>Cart</h3>
            <p>Update quantities • remove items • persist locally</p>
          </div>

          <div class="cart-grid">
            <div class="card" style="padding:16px; border-radius:22px;">
              <table class="table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Price</th>
                    <th style="width:170px">Quantity</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  ${items
                    .map(
                      (it) => `
                        <tr>
                          <td>
                            <div style="display:flex; gap:12px; align-items:center;">
                              <div style="width:64px; height:54px; border-radius:14px; overflow:hidden; border:1px solid rgba(255,255,255,0.12); background:rgba(255,255,255,0.03)">
                                <img src="${it.product.images.main}" alt="${it.product.name}" style="width:100%; height:100%; object-fit:cover" />
                              </div>
                              <div>
                                <div style="font-weight:850; font-size:12.5px; line-height:1.25">${it.product.name}</div>
                                <div class="small">${it.product.scarcity.label}</div>
                              </div>
                            </div>
                            <div style="margin-top:8px">
                              <button class="btn" data-remove="${it.product.id}" style="padding:9px 12px; border-radius:12px; font-size:12px">Remove</button>
                              <a class="btn ghost" href="/product/${it.product.id}" style="padding:9px 12px; border-radius:12px; font-size:12px">View</a>
                            </div>
                          </td>
                          <td>${formatMoney(it.product.price)}</td>
                          <td>
                            <div class="qty">
                              <button class="btn" data-dec="${it.product.id}" style="padding:10px 12px; border-radius:12px">-</button>
                              <input class="qty-input" data-qty="${it.product.id}" type="number" min="1" step="1" value="${it.qty}" />
                              <button class="btn" data-inc="${it.product.id}" style="padding:10px 12px; border-radius:12px">+</button>
                            </div>
                          </td>
                          <td>${formatMoney(it.product.price * it.qty)}</td>
                        </tr>
                      `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>

            <div class="card" style="padding:16px; border-radius:22px; height:fit-content;">
              <div style="font-weight:950">Order Summary</div>
              <div class="sep"></div>
              <div class="small" style="display:flex; justify-content:space-between; gap:10px; margin-top:8px"><span>Subtotal</span><span>${formatMoney(subtotal)}</span></div>
              <div class="small" style="display:flex; justify-content:space-between; gap:10px; margin-top:8px"><span>Shipping</span><span>${formatMoney(shipping)}</span></div>
              <div class="small" style="display:flex; justify-content:space-between; gap:10px; margin-top:8px"><span>Tax</span><span>${formatMoney(tax)}</span></div>
              <div class="sep"></div>
              <div style="display:flex; justify-content:space-between; gap:10px; align-items:baseline;">
                <div style="font-weight:950; font-size:14px;">Total</div>
                <div style="color:rgba(214,178,94,0.98); font-weight:1000; font-size:22px">${formatMoney(total)}</div>
              </div>

              <div style="height:14px"></div>
              <button class="btn gold" id="to-checkout" style="width:100%">Proceed to Checkout</button>
              <div class="small" style="margin-top:10px">Mock payment • no real charges.</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }, {
    afterRender: () => {
      root.querySelectorAll('[data-remove]').forEach((b) => {
        b.addEventListener('click', () => {
          store.removeFromCart(b.getAttribute('data-remove'));
          router.navigate('/cart');
        });
      });

      root.querySelectorAll('[data-dec]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-dec');
          const cur = store.state.cart[id] || 0;
          store.setQty(id, Math.max(0, cur - 1));
          router.navigate('/cart');
        });
      });
      root.querySelectorAll('[data-inc]').forEach((b) => {
        b.addEventListener('click', () => {
          const id = b.getAttribute('data-inc');
          const cur = store.state.cart[id] || 0;
          store.setQty(id, cur + 1);
          router.navigate('/cart');
        });
      });
      root.querySelectorAll('.qty-input').forEach((inp) => {
        inp.addEventListener('change', () => {
          store.setQty(inp.getAttribute('data-qty'), inp.value);
          router.navigate('/cart');
        });
      });

      root.querySelector('#to-checkout')?.addEventListener('click', () => {
        router.navigate('/checkout');
      });

      root.querySelectorAll('[data-nav]').forEach((btn) => btn.addEventListener('click', () => router.navigate(btn.getAttribute('data-nav'))));
    }
  });
}

