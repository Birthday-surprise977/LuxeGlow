export function renderHeader() {
  // Counts rendered dynamically in global handlers; placeholders are ok.
  return `
    <header class="header">
      <div class="container header-inner">
        <a href="/" data-nav="/" class="brand" aria-label="LuxeGlow home">
          <div class="logo" aria-hidden="true"></div>
          <div>
            <h1>LuxeGlow</h1>
            <small>Luxury Fashion & Jewelry</small>
          </div>
        </a>

        <nav class="nav" aria-label="Primary">
          <a href="/shop" data-nav="/shop">Shop</a>
          <a href="/about" data-nav="/about">About</a>
          <a href="/contact" data-nav="/contact">Contact</a>
          <a href="/order/tracking" data-nav="/order/tracking">Tracking</a>
        </nav>

        <div class="header-actions">
          <button class="icon-btn" id="wishlist-btn" title="Wishlist" type="button">
            <span style="font-size:18px">❤️</span>
            <span class="badge" id="wishlist-badge">0</span>
          </button>
          <button class="icon-btn" id="cart-btn" title="Cart" type="button">
            <span style="font-size:18px">🛒</span>
            <span class="badge" id="cart-badge">0</span>
          </button>
          <button class="icon-btn" id="account-btn" title="Account" type="button">
            <span style="font-size:18px">👤</span>
          </button>
        </div>
      </div>
    </header>
  `;
}

