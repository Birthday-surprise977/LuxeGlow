import { renderLayout } from '../ui/layout.js';

export function renderContact(root, ctx, store, router) {
  renderLayout(root, { title: 'Contact — LuxeGlow' }, () => {
    return `
      <div class="page fade-in">
        <div class="container">
          <div class="section-title" style="margin-top:0;">
            <h3>Contact</h3>
            <p>Support + inquiry form</p>
          </div>

          <div class="grid" style="grid-template-columns: 1fr 1fr; gap:14px;">
            <div class="card" style="padding:18px; border-radius:22px;">
              <div style="font-weight:950; font-size:16px">Message LuxeGlow Support</div>
              <div class="small" style="margin-top:8px; line-height:1.6">We respond to most inquiries within 24 hours (demo).</div>
              <div style="height:14px"></div>
              <form id="contact-form">
                <div class="grid" style="grid-template-columns:1fr 1fr;">
                  <div class="field"><label>Name</label><input name="name" /></div>
                  <div class="field"><label>Email</label><input name="email" /></div>
                </div>
                <div style="height:12px"></div>
                <div class="field"><label>Subject</label><input name="subject" value="Order help" /></div>
                <div style="height:12px"></div>
                <div class="field"><label>Message</label><textarea name="message" rows="5" placeholder="Tell us what you need…" ></textarea></div>
                <div style="height:12px"></div>
                <div class="note" id="contact-msg" style="display:none"></div>
                <button class="btn gold" type="submit" style="width:100%">Send Message</button>
              </form>
            </div>

            <div class="card" style="padding:18px; border-radius:22px;">
              <div style="font-weight:950">Support info</div>
              <div class="small" style="margin-top:8px; line-height:1.7">
                • Email: support@luxeglow.example
                <br/>• Hours: Mon–Fri • 9am–6pm
                <br/>• Returns: 30-day policy (demo)
                <br/>• Supplier links included on each product page
              </div>
              <div class="sep"></div>
              <div style="font-weight:900; color:rgba(214,178,94,0.98)">Shipping note</div>
              <div class="small" style="margin-top:8px; line-height:1.7">Dropshipping timelines vary by supplier region. Use the tracking page for realistic updates.</div>
              <div style="height:14px"></div>
              <button class="btn" data-nav="/order/tracking" style="width:100%">Open Tracking</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }, {
    afterRender: () => {
      root.querySelectorAll('[data-nav]').forEach((b) => b.addEventListener('click', () => router.navigate(b.getAttribute('data-nav'))));
      root.querySelector('#contact-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = root.querySelector('#contact-msg');
        msg.style.display = 'block';
        msg.textContent = 'Message sent successfully. Support will reach out shortly.';
        e.target.reset();
        setTimeout(() => (msg.style.display = 'none'), 3500);
      });
    }
  });
}

