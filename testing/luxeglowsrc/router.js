export const router = {
  _routes: new Map(),

  register(path, renderFn) {
    // path examples: '/', '/shop', '/product/:id'
    this._routes.set(path, renderFn);
  },

  navigate(path) {
    if (!path.startsWith('/')) path = `/${path}`;
    window.history.pushState({}, '', path);
    this.render();
  },

  navigateFromLocation() {
    this.render();
  },

  getParams(routePattern) {
    // turn '/product/:id' into regex and extract params
    const names = [];
    const regexStr = routePattern
      .replace(/\//g, '\\/')
      .replace(/:([^/]+)/g, (_, name) => {
        names.push(name);
        return '([^/]+)';
      });
    const regex = new RegExp(`^${regexStr}$`);
    return { regex, names };
  },

  match() {
    const loc = window.location.pathname;

    // exact match first
    if (this._routes.has(loc)) return { key: loc, params: {} };

    // param routes
    for (const key of this._routes.keys()) {
      if (!key.includes(':')) continue;
      const { regex, names } = this.getParams(key);
      const m = loc.match(regex);
      if (!m) continue;
      const params = {};
      names.forEach((n, i) => (params[n] = decodeURIComponent(m[i + 1])));
      return { key, params };
    }

    return { key: '/', params: {} };
  },

  render() {
    const root = document.getElementById('app');
    if (!root) return;

    const { key, params } = this.match();
    const renderFn = this._routes.get(key);
    root.classList.remove('fade-in');
    // Ensure animation triggers
    void root.offsetWidth;
    root.classList.add('fade-in');

    if (renderFn) {
      renderFn({ params });
    }
  }
};

