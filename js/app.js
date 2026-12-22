(() => {
  const WA = '573216396846';
  const msg = encodeURIComponent('Hola, vi el portafolio de Flor & Belleza y quiero agendar una demostración.');
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = `https://wa.me/${WA}?text=${msg}`; a.target = '_blank'; a.rel = 'noopener'; });

  const barra = document.getElementById('barra');
  const onScroll = () => barra.classList.toggle('solida', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.revelar').forEach(el => io.observe(el));

  document.querySelectorAll('.pestana').forEach(b => b.onclick = () => {
    document.querySelectorAll('.pestana').forEach(x => x.classList.toggle('activa', x === b));
    document.querySelectorAll('.panel').forEach(p => {
      const on = p.dataset.panel === b.dataset.tab; p.classList.toggle('activo', on);
      if (on) p.querySelectorAll('.revelar').forEach(el => el.classList.add('visible'));
    });
  });

  const visor = document.getElementById('visor'), vimg = visor.querySelector('img');
  document.querySelectorAll('[data-zoom]').forEach(b => b.addEventListener('click', () => { vimg.src = b.dataset.zoom; visor.hidden = false; document.body.style.overflow = 'hidden'; }));
  const cerrar = () => { visor.hidden = true; document.body.style.overflow = ''; };
  visor.onclick = cerrar; addEventListener('keydown', e => e.key === 'Escape' && cerrar());
})();
