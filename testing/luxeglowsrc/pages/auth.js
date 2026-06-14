import { renderLayout } from '../ui/layout.js';

export function renderAuth(root, ctx, store, router) {
  renderLayout(root, { title: 'Account — LuxeGlow' }, () => {
    const auth = store.state.auth;

    return `
      <div class="page fade-in">
        <div class="container">
          <div class="section-title" style="margin-top:0;">
            <h3>${auth ? `Welcome, ${auth.name}` : 'Login / Sign up'}</h3>
            <p>Basic UI-only authentication</p>
          </div>

          <div class="grid" style="grid-template-columns: 1fr 1fr; gap:14px;">
            <div class="card" style="padding:18px; border-radius:22px;">
              ${auth ? `
                <div class="kicker">Account active</div>
                <div style="font-family:Playfair Display, serif; font-size:26px; font-weight:900; margin-top:8px;">${auth.name}</div>
                <div class="small" style="margin-top:10px; line-height:1.6">Email: ${auth.email}</div>
                <div style="height:14px"></div>
                <button class="btn" id="logout" style="width:100%">Log out</button>
              ` : `
                <div class="kicker">Secure your glow</div>
                <div style="font-family:Playfair Display, serif; font-size:26px; font-weight:900; margin-top:8px;">Login</div>
                <div class="small" style="margin-top:10px; line-height:1.6">This demo stores session locally.</div>

                <div style="height:14px"></div>
                <form id="login-form">
                  <div class="field"><label>Email</label><input name="email" type="email" autocomplete="email" required /></div>
                  <div style="height:12px"></div>
                  <div class="field"><label>Name</label><input name="name" autocomplete="name" required /></div>
                  <div style="height:14px"></div>
                  <button class="btn gold" type="submit" style="width:100%">Login</button>
                </form>
              `}
            </div>

            <div class="card" style="padding:18px; border-radius:22px;">
              ${auth ? `
                <div class="kicker">Your favorites</div>
                <div style="font-weight:950; font-size:16px; margin-top:8px">Wishlist</div>
                <div class="small" style="margin-top:8px; line-height:1.6">Saved items appear in the Shop Wishlist widget.</div>
                <div style="height:14px"></div>
                <button class="btn gold" data-nav="/shop" style="width:100%">Browse Shop</button>
              ` : `
                <div class="kicker">Create your account</div>
                <div style="font-family:Playfair Display, serif; font-size:26px; font-weight:900; margin-top:8px;">Sign up</div>
                <div class="small" style="margin-top:10px; line-height:1.6">No password required for UI demo.</div>

                <div style="height:14px"></div>
                <form id="signup-form">
                  <div class="field"><label>Email</label><input name="email" type="email" autocomplete="email" required /></div>
                  <div style="height:12px"></div>
                  <div class="field"><label>Name</label><input name="name" autocomplete="name" required /></div>
                  <div style="height:14px"></div>
                  <button class="btn gold" type="submit" style="width:100%">Create Account</button>
                </form>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
  }, {
    afterRender: () => {
      const logout = root.querySelector('#logout');
      logout?.addEventListener('click', () => {
        store.logout();
        router.navigate('/');
      });

      root.querySelector('#login-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        store.login({ email: fd.get('email'), name: fd.get('name') });
        router.navigate('/shop');
      });

      root.querySelector('#signup-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        store.login({ email: fd.get('email'), name: fd.get('name') });
        router.navigate('/shop');
      });

      root.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => router.navigate(b.getAttribute('data-nav'))));
    }
  });
}

