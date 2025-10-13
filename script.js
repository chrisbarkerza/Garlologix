// Small enhancements: mobile nav toggle and current year
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Experience counters: animate when in view, reset when out of view
  const counters = Array.from(document.querySelectorAll('.metric-number'));
  if (counters.length) {
    const active = new WeakMap();

    const format = (n) => n.toLocaleString(undefined);

    function animate(el) {
      const target = Number(el.getAttribute('data-count-to')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const start = 0;
      const duration = Math.min(2400, Math.max(900, 800 + target * 0.2));
      const t0 = performance.now();
      active.set(el, true);

      function frame(now) {
        if (!active.get(el)) return; // cancelled/reset
        const p = Math.min(1, (now - t0) / duration);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(start + (target - start) * eased);
        el.textContent = `${format(val)}${suffix}`;
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting && entry.intersectionRatio > 0) {
          // Restart animation
          active.set(el, false); // cancel any running
          el.textContent = '0' + (el.getAttribute('data-suffix') || '');
          requestAnimationFrame(() => animate(el));
        } else {
          // Reset when leaving view so it restarts next time
          active.set(el, false);
          el.textContent = '0' + (el.getAttribute('data-suffix') || '');
        }
      });
    }, { threshold: [0, 0.35, 0.75, 1] });

    counters.forEach((el) => io.observe(el));
  }
})();
