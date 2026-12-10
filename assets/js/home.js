// Home page behaviour: News ticker + filter + year groups, mobile "Details" toggles,
// Focus hover state, and the mobile section menu.
(function () {
  'use strict';

  function slice(nodes) { return Array.prototype.slice.call(nodes); }

  // ---------- News: rotating ticker, "Show all" opens the full timeline ----------
  // Folded: the newest few items roll upward, one line, beside the title. Unfolded: category pills
  // and every year group, all open. Each year still opens and closes on its own.
  var section = document.getElementById('news');
  var list = document.querySelector('[data-news]');
  if (section && list) {
    var years = slice(list.querySelectorAll('.pf-nyear'));
    var toggle = section.querySelector('[data-news-toggle]');
    var label = toggle ? toggle.querySelector('[data-label]') : null;
    var collapseBtn = section.querySelector('[data-news-collapse]');
    var pills = slice(section.querySelectorAll('.pf-pill-f'));
    var filter = 'all';
    var open = [];

    var render = function () {
      years.forEach(function (y, i) {
        var rows = slice(y.querySelectorAll('.pf-nrow'));
        var vis = rows.filter(function (r) { return filter === 'all' || r.getAttribute('data-cat') === filter; });
        rows.forEach(function (r) {
          r.classList.toggle('is-hidden', vis.indexOf(r) < 0);
          r.classList.remove('is-end');
        });
        if (vis.length) vis[vis.length - 1].classList.add('is-end');
        y.hidden = !vis.length;
        var count = y.querySelector('[data-count]');
        if (count) count.textContent = vis.length + (vis.length === 1 ? ' item' : ' items');
        y.classList.toggle('is-open', !!open[i]);
        y.querySelector('.pf-nyear-head').setAttribute('aria-expanded', String(!!open[i]));
      });
    };
    var openAll = function () { years.forEach(function (y, i) { open[i] = true; }); };

    // ticker
    var ticker = section.querySelector('[data-ticker]');
    var items = ticker ? slice(ticker.querySelectorAll('.pf-nt-item')) : [];
    var current = 0, timer = null, paused = false;
    var expanded = false;
    var show = function (k) {
      var next = (k + items.length) % items.length;
      if (next === current && items[current].classList.contains('is-active')) return;
      var prev = items[current];
      current = next;
      items.forEach(function (it, i) {
        it.classList.toggle('is-active', i === current);
        it.classList.toggle('is-leaving', it === prev && i !== current);
        it.setAttribute('aria-hidden', String(i !== current));
      });
      if (prev && prev !== items[current]) {
        setTimeout(function () { prev.classList.remove('is-leaving'); }, 600);
      }
    };
    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
    var start = function () {
      stop();
      if (items.length < 2 || expanded || paused || document.hidden) return;
      timer = setInterval(function () { show(current + 1); }, 3500);
    };
    if (ticker) {
      ticker.addEventListener('mouseenter', function () { paused = true; stop(); });
      ticker.addEventListener('mouseleave', function () { paused = false; start(); });
      ticker.addEventListener('focusin', function () { paused = true; stop(); });
      ticker.addEventListener('focusout', function () { paused = false; start(); });
      document.addEventListener('visibilitychange', start);
      items.forEach(function (it, i) { it.setAttribute('aria-hidden', String(i !== 0)); });
    }

    var setExpanded = function (v) {
      expanded = v;
      section.classList.toggle('is-expanded', v);
      if (toggle) toggle.setAttribute('aria-expanded', String(v));
      if (label) label.textContent = v ? 'Show less' : 'Show all';
      if (v) { openAll(); render(); stop(); } else { start(); }
    };

    years.forEach(function (y, i) {
      y.querySelector('.pf-nyear-head').addEventListener('click', function () {
        open[i] = !open[i];
        render();
      });
    });
    pills.forEach(function (p) {
      p.addEventListener('click', function () {
        filter = p.getAttribute('data-filter');
        pills.forEach(function (q) {
          var on = q === p;
          q.classList.toggle('is-active', on);
          q.setAttribute('aria-pressed', String(on));
        });
        openAll();
        render();
      });
    });
    if (toggle) toggle.addEventListener('click', function () { setExpanded(!expanded); });
    if (collapseBtn) {
      collapseBtn.addEventListener('click', function () {
        setExpanded(false);
        if (section.getBoundingClientRect().top < 0) section.scrollIntoView({ block: 'start' });
      });
    }

    section.classList.add('is-collapsible');
    openAll();
    render();
    setExpanded(false);
  }

  // ---------- "Details" toggles (phone) ----------
  Array.prototype.forEach.call(document.querySelectorAll('.pf-details'), function (btn) {
    btn.addEventListener('click', function () {
      var host = btn.closest('.pf-pub, .pf-xrow');
      if (!host) return;
      var open = !host.classList.contains('is-open');
      host.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      if (btn.firstChild && btn.firstChild.nodeType === 3) btn.firstChild.textContent = open ? 'Hide' : 'Details';
    });
  });

  // ---------- Focus: hovering a card highlights its brain region and line ----------
  var focus = document.querySelector('[data-focus]');
  if (focus) {
    Array.prototype.forEach.call(focus.querySelectorAll('[data-side]'), function (panel) {
      panel.addEventListener('mouseenter', function () { focus.setAttribute('data-active', panel.getAttribute('data-side')); });
      panel.addEventListener('mouseleave', function () { focus.removeAttribute('data-active'); });
    });
  }

  // ---------- Floating section menu ----------
  var fab = document.querySelector('[data-fab]');
  if (fab) {
    var btn = fab.querySelector('.pf-fab-btn');
    var panel = fab.querySelector('.pf-fab-panel');
    var hero = document.getElementById('hero');
    var setOpen = function (open) {
      fab.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    };
    btn.addEventListener('click', function () { setOpen(!fab.classList.contains('is-open')); });
    Array.prototype.forEach.call(panel.querySelectorAll('a'), function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    var onScroll = function () {
      var past = hero ? hero.getBoundingClientRect().bottom < 0 : window.scrollY > 300;
      fab.classList.toggle('is-visible', past);
      if (!past) setOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
})();
