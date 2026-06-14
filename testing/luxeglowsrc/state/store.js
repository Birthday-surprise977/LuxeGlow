import { products } from '../data/products.js';

const LS_KEYS = {
  cart: 'luxeglowsrc:cart',
  wishlist: 'luxeglowsrc:wishlist',
  auth: 'luxeglowsrc:auth',
  lastOrder: 'luxeglowsrc:lastOrder'
};

function safeParse(json, fallback) {
  try {
    return JSON.parse(json);
  } catch {
    return fallback;
  }
}

export const store = {
  state: {
    cart: loadCart(),
    wishlist: loadWishlist(),
    auth: loadAuth(),
    lastOrder: loadLastOrder()
  },

  get products() {
    return products;
  },

  cartCount() {
    return Object.values(this.state.cart).reduce((sum, qty) => sum + qty, 0);
  },

  wishlistCount() {
    return new Set(this.state.wishlist).size;
  },

  persist() {
    localStorage.setItem(LS_KEYS.cart, JSON.stringify(this.state.cart));
    localStorage.setItem(LS_KEYS.wishlist, JSON.stringify(this.state.wishlist));
    localStorage.setItem(LS_KEYS.auth, JSON.stringify(this.state.auth));
    localStorage.setItem(LS_KEYS.lastOrder, JSON.stringify(this.state.lastOrder));
  },

  // cart ops
  addToCart(productId, qty = 1) {
    const id = String(productId);
    this.state.cart[id] = (this.state.cart[id] || 0) + qty;
    if (this.state.cart[id] <= 0) delete this.state.cart[id];
    this.persist();
  },

  setQty(productId, qty) {
    const id = String(productId);
    const q = Number(qty);
    if (!Number.isFinite(q) || q <= 0) {
      delete this.state.cart[id];
    } else {
      this.state.cart[id] = Math.floor(q);
    }
    this.persist();
  },

  removeFromCart(productId) {
    delete this.state.cart[String(productId)];
    this.persist();
  },

  clearCart() {
    this.state.cart = {};
    this.persist();
  },

  // wishlist ops
  isWished(productId) {
    return new Set(this.state.wishlist).has(String(productId));
  },

  toggleWishlist(productId) {
    const id = String(productId);
    const set = new Set(this.state.wishlist);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    this.state.wishlist = [...set];
    this.persist();
  },

  // auth (simple UI-only)
  login({ email, name }) {
    this.state.auth = { email, name, createdAt: Date.now() };
    this.persist();
  },

  logout() {
    this.state.auth = null;
    this.persist();
  },

  // order tracking
  setLastOrder(order) {
    this.state.lastOrder = order;
    this.persist();
  }
};

function loadCart() {
  const raw = localStorage.getItem(LS_KEYS.cart);
  return raw ? safeParse(raw, {}) : {};
}

function loadWishlist() {
  const raw = localStorage.getItem(LS_KEYS.wishlist);
  return raw ? safeParse(raw, []) : [];
}

function loadAuth() {
  const raw = localStorage.getItem(LS_KEYS.auth);
  return raw ? safeParse(raw, null) : null;
}

function loadLastOrder() {
  const raw = localStorage.getItem(LS_KEYS.lastOrder);
  return raw ? safeParse(raw, null) : null;
}

