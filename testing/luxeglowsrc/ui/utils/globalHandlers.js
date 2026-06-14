import { store } from '../../state/store.js';

export function attachGlobalHandlers(root) {
  // Wire anchor clicks with data-nav to avoid full reloads.
  root.querySelectorAll('a[data-nav]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const path = a.getAttribute('data-nav');
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
  });

  const routerNavigate = (path) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  // badges
  const cartBadge = root.querySelector('#cart-badge');
  const wishBadge = root.querySelector('#wishlist-badge');
  if (cartBadge) cartBadge.textContent = String(store.cartCount());
  if (wishBadge) wishBadge.textContent = String(store.wishlistCount());

  root.querySelector('#cart-btn')?.addEventListener('click', () => routerNavigate('/cart'));
  root.querySelector('#wishlist-btn')?.addEventListener('click', () => {
    // Wishlist opens shop filtered view via query in path (simple)
    // We'll implement as /shop and let shop show recommendations; for now just navigate.
    routerNavigate('/shop');
    // highlight is handled by productGrid buttons
  });
  root.querySelector('#account-btn')?.addEventListener('click', () => routerNavigate('/auth'));
}

