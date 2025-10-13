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

  // Accessible Tabs for Who We Serve
  const tabContainers = document.querySelectorAll('[data-tabs]');
  tabContainers.forEach((tabsRoot) => {
    const tablist = tabsRoot.querySelector('[role="tablist"]');
    if (!tablist) return;
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));

    function activate(index, focus = true) {
      tabs.forEach((t, i) => {
        const selected = i === index;
        t.setAttribute('aria-selected', String(selected));
        t.tabIndex = selected ? 0 : -1;
        const panel = panels[i];
        if (panel) panel.hidden = !selected;
        if (selected && focus) t.focus();
      });
    }

    // Initial state
    let current = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    if (current < 0) current = 0; // fallback
    activate(current, false);

    // Click
    tabs.forEach((t, i) => t.addEventListener('click', () => { current = i; activate(i, false); }));

    // Keyboard nav
    tablist.addEventListener('keydown', (e) => {
      const key = e.key;
      if (key === 'ArrowRight' || key === 'ArrowLeft') {
        e.preventDefault();
        const dir = key === 'ArrowRight' ? 1 : -1;
        current = (current + dir + tabs.length) % tabs.length;
        activate(current);
      } else if (key === 'Home') {
        e.preventDefault(); current = 0; activate(current);
      } else if (key === 'End') {
        e.preventDefault(); current = tabs.length - 1; activate(current);
      } else if (key === 'Enter' || key === ' ') {
        e.preventDefault(); activate(current);
      }
    });
  });
})();
