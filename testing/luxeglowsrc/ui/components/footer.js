export function renderFooter() {
  return `
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <div style="font-family:Playfair Display, serif; font-weight:900; font-size:18px; color:rgba(214,178,94,0.98)">LuxeGlow</div>
          <div class="small" style="margin-top:8px; line-height:1.7">Luxury black & gold dropshipping demo. Supplier links included per product.</div>
        </div>
        <div>
          <div style="font-weight:900">Pages</div>
          <div style="height:10px"></div>
          <div class="small" style="display:flex; flex-direction:column; gap:8px">
            <a href="/shop" data-nav="/shop">Shop</a>
            <a href="/about" data-nav="/about">About</a>
            <a href="/contact" data-nav="/contact">Contact</a>
            <a href="/order/tracking" data-nav="/order/tracking">Tracking</a>
          </div>
        </div>
        <div>
          <div style="font-weight:900">Legal (demo)</div>
          <div style="height:10px"></div>
          <div class="small" style="line-height:1.7">
            No real payments.
            <br/>No real inventory.
            <br/>Images are placeholders.
          </div>
        </div>
      </div>
    </footer>
  `;
}

