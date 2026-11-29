import './style.css';

// Revelação ao rolar: [data-reveal] ganha .is-in (mesma lógica da base dos showcases).
document.documentElement.classList.add('js');
const els = document.querySelectorAll('[data-reveal]');
if (!('IntersectionObserver' in window)) {
  els.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  els.forEach((el) => {
    // o que já está na primeira tela aparece direto
    if (scrollY === 0 && el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in');
    else io.observe(el);
  });
}

