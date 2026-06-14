export function ensureBackground() {
  let el = document.getElementById('luxeglowsrc-bg');
  if (el) return;

  el = document.createElement('div');
  el.id = 'luxeglowsrc-bg';
  el.className = 'bg-anim';
  document.body.prepend(el);
}

