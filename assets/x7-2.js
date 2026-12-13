/* 7.2 «Золотая осень»: холмы вместо острых гор, падающие листья лиственницы на первом экране и на панораме */
document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  const svg = hero?.querySelector('.front svg');
  if (svg) svg.innerHTML =
    '<path d="M0 190 L0 100 C 160 60 300 70 440 96 C 600 126 720 64 900 70 C 1080 76 1200 120 1440 86 L1440 190Z"/>' +
    '<path d="M0 190 L0 142 C 220 120 420 132 620 146 C 820 160 1000 118 1200 128 C 1320 134 1400 144 1440 140 L1440 190Z"/>';
  const leaves = (box, n) => {
    if (!box) return;
    const w = document.createElement('div'); w.className = 'x72-leaves'; w.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < n; i++) {
      const l = document.createElement('i');
      l.style.cssText = `left:${Math.random() * 100}%;animation-duration:${9 + Math.random() * 9}s;animation-delay:${-Math.random() * 18}s`;
      w.appendChild(l);
    }
    box.appendChild(w);
  };
  leaves(hero, innerWidth < 600 ? 10 : 18);
  leaves(document.querySelector('.panorama'), innerWidth < 600 ? 6 : 10);
});
