(() => {
  const one = selector => document.querySelector(selector);
  const mast = one('.mast');
  const menu = one('#menuToggle');
  const routes = one('#routes');
  const progress = one('#pbar');
  function updateHeader() {
    mast.classList.toggle('solid', scrollY > 20 || routes.classList.contains('open'));
    if (progress) progress.style.width = 100 * scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight) + '%';
  }
  function toggle(open) {
    routes.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    updateHeader();
    if (open) routes.querySelector('a').focus({preventScroll:true});
  }
  menu.onclick = () => toggle(!routes.classList.contains('open'));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target) && routes.classList.contains('open')) toggle(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && routes.classList.contains('open')) {
      toggle(false);
      menu.focus();
    }
  });
  mast.addEventListener('focusout', event => {
    if (!mast.contains(event.relatedTarget)) toggle(false);
  });
  matchMedia('(max-width:1120px)').addEventListener('change', () => toggle(false));
  window.addEventListener('scroll',updateHeader,{passive:true});
  updateHeader();

  const reveal = '.prod-card,.sp-card,.guide-sec,.tip-card,.legal-section,.val-card,.tl-item,.team-card,.vid-grid,.stat,.comp-card,.faq-item,.supply-card,.gal-item';
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    },{rootMargin:'0px 0px 60px'});
    document.querySelectorAll(reveal).forEach(item => observer.observe(item));
  }

  document.querySelectorAll('.gal-item,.prod-wish').forEach(item => {
    item.tabIndex = 0;
    item.setAttribute('role','button');
    item.setAttribute('aria-label',item.dataset.name || 'Favorite ' + item.closest('.prod-card').querySelector('.prod-name').textContent);
    item.onkeydown = event => {
      if (['Enter',' '].includes(event.key)) {
        event.preventDefault();
        item.click();
      }
    };
  });
  const lightbox = one('#lightbox');
  if (lightbox) {
    const content = one('main');
    lightbox.setAttribute('role','dialog');
    lightbox.setAttribute('aria-modal','true');
    lightbox.setAttribute('aria-labelledby','lbName');
    let source;
    content.addEventListener('click', event => {
      const item = event.target.closest('.gal-item');
      if (item) source = item;
    },true);
    new MutationObserver(() => {
      const visible = lightbox.classList.contains('open');
      for (const child of [...content.children, mast, one('.end')]) {
        if (child !== lightbox && !child.contains(lightbox)) child.inert = visible;
      }
      if (!visible) source?.focus({preventScroll:true});
    }).observe(lightbox,{attributes:true,attributeFilter:['class']});
  }
  document.querySelectorAll('.faq-q').forEach(q => q.onclick = () => {
    const open = q.getAttribute('aria-expanded') !== 'true';
    document.querySelectorAll('.faq-q').forEach(other => {
      other.setAttribute('aria-expanded',String(other === q && open));
      other.parentElement.classList.toggle('open',other === q && open);
    });
  });
})();
