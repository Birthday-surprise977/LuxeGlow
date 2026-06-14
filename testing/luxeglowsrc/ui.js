import { renderHome } from './pages/home.js';
import { renderShop } from './pages/shop.js';
import { renderProduct } from './pages/product.js';
import { renderCart } from './pages/cart.js';
import { renderCheckout } from './pages/checkout.js';
import { renderConfirmation } from './pages/confirmation.js';
import { renderTracking } from './pages/tracking.js';
import { renderAbout } from './pages/about.js';
import { renderContact } from './pages/contact.js';
import { renderAuth } from './pages/auth.js';

export function renderApp(root, appRouter, store) {
  // register routes once
  if (appRouter._routes.size === 0) {
    appRouter.register('/', (ctx) => {
      root.innerHTML = '';
      renderHome(root, ctx, store, appRouter);
    });

    appRouter.register('/shop', (ctx) => {
      root.innerHTML = '';
      renderShop(root, ctx, store, appRouter);
    });

    appRouter.register('/product/:id', (ctx) => {
      root.innerHTML = '';
      renderProduct(root, ctx, store, appRouter);
    });

    appRouter.register('/cart', (ctx) => {
      root.innerHTML = '';
      renderCart(root, ctx, store, appRouter);
    });

    appRouter.register('/checkout', (ctx) => {
      root.innerHTML = '';
      renderCheckout(root, ctx, store, appRouter);
    });

    appRouter.register('/order/confirmation', (ctx) => {
      root.innerHTML = '';
      renderConfirmation(root, ctx, store, appRouter);
    });

    appRouter.register('/order/tracking', (ctx) => {
      root.innerHTML = '';
      renderTracking(root, ctx, store, appRouter);
    });

    appRouter.register('/about', (ctx) => {
      root.innerHTML = '';
      renderAbout(root, ctx, store, appRouter);
    });

    appRouter.register('/contact', (ctx) => {
      root.innerHTML = '';
      renderContact(root, ctx, store, appRouter);
    });

    appRouter.register('/auth', (ctx) => {
      root.innerHTML = '';
      renderAuth(root, ctx, store, appRouter);
    });
  }

  appRouter.render();
}


