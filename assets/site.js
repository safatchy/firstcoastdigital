{
  // mobile menu
  const d = document.querySelector('.drawer');
  document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => { d.classList.add('open'); document.body.style.overflow = 'hidden'; }));
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => { d.classList.remove('open'); document.body.style.overflow = ''; }));
  d && d.addEventListener('click', e => { if (e.target === d) { d.classList.remove('open'); document.body.style.overflow = ''; } });

  // background images from the live site's media library; a gradient shows if they can't load
  document.querySelectorAll('[data-bg]').forEach(el => {
    const im = new Image();
    im.onload = () => { el.style.backgroundImage = `url("${el.dataset.bg}")`; el.setAttribute('data-loaded', ''); };
    im.src = el.dataset.bg;
  });

  // label table cells for the stacked mobile view
  document.querySelectorAll('table.stack').forEach(t => {
    const h = [...t.querySelectorAll('thead th')].map(x => x.textContent);
    t.querySelectorAll('tbody tr').forEach(r => [...r.children].forEach((c, i) => c.dataset.l = h[i] || ''));
  });

  // demo forms
  document.querySelectorAll('form.lead-f').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); const m = f.querySelector('.okmsg'); if (m) m.style.display = 'block';
  }));

  // reveal on scroll
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));

  const y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
}
