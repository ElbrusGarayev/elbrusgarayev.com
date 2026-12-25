/* Elbrus Garayev — apps gallery
   Renders window.APPS as cards and opens each app in a photo/video viewer.
   Loads before main.js, so its nav links and reveals are picked up there. */
(function () {
  'use strict';

  var apps = window.APPS || [];
  var section = document.getElementById('apps');
  var grid = document.querySelector('[data-app-grid]');
  var dialog = document.querySelector('[data-viewer]');
  if (!apps.length || !section || !grid || !dialog) return;

  var ICONS = {
    image: 'M4 5h16v14H4zM4 16l4.5-4.5 4 4 2.5-2.5 5 5M15.5 9.5h.01',
    video: 'M8 5.5v13l10.5-6.5z',
    arrow: 'M7 17 17 7M8 7h9v9'
  };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function t(key) { return window.i18n ? window.i18n.t(key) : key; }

  // Text may be a string or { en, az, ru }
  function local(value) {
    if (!value || typeof value === 'string') return value || '';
    return value[window.i18n ? window.i18n.lang : 'en'] || value.en || '';
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function icon(name, className) {
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'icon icon--sm ' + (className || ''));
    var path = document.createElementNS(NS, 'path');
    path.setAttribute('d', ICONS[name]);
    svg.appendChild(path);
    return svg;
  }

  function appIcon(app) {
    if (!app.icon) {
      var letter = el('span', 'app-icon app-icon--letter', app.name.charAt(0));
      letter.setAttribute('aria-hidden', 'true');
      return letter;
    }
    var img = el('img', 'app-icon');
    img.src = app.icon;
    img.alt = '';
    img.width = img.height = 56;
    img.loading = 'lazy';
    return img;
  }

  function platformList(app) {
    var ul = el('ul', 'platforms');
    ul.setAttribute('role', 'list');
    (app.platforms || []).forEach(function (p) { ul.appendChild(el('li', '', p)); });
    return ul;
  }

  function image(src, alt, className) {
    var img = el('img', className);
    img.loading = 'lazy';
    img.decoding = 'async';
    img.src = src;
    img.alt = alt || '';
    return img;
  }

  function video(item, className) {
    var v = el('video', className);
    v.playsInline = true;
    v.preload = item.poster ? 'none' : 'metadata';
    if (item.poster) v.poster = local(item.poster);
    v.src = local(item.src);
    return v;
  }

  /* ---------- Cards ---------- */
  function card(app, index) {
    var media = app.media || [];
    var article = el('article', 'app-card reveal');
    article.style.setProperty('--i', index % 3);

    var open = el('button', 'app-card__open');
    open.type = 'button';
    open.setAttribute('aria-label', app.name + ' — ' + t('apps.view'));
    open.addEventListener('click', function () { show(app); });

    var cover = el('div', 'app-card__media');
    if (!media.length) {
      cover.appendChild(appIcon(app));
    } else if (media[0].type === 'video') {
      var clip = video(media[0], 'app-card__cover');
      clip.muted = true;
      clip.loop = true;
      cover.appendChild(clip);
      open.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'mouse' && !reduceMotion.matches) clip.play().catch(function () {});
      });
      open.addEventListener('pointerleave', function () { clip.pause(); });
    } else {
      cover.appendChild(image(local(media[0].src), '', 'app-card__cover'));
    }

    if (media.length) {
      var counts = el('div', 'app-card__counts');
      counts.setAttribute('aria-hidden', 'true');
      ['image', 'video'].forEach(function (type) {
        var n = media.filter(function (m) { return m.type === type; }).length;
        if (!n) return;
        var badge = el('span', 'app-card__count');
        badge.appendChild(icon(type));
        badge.appendChild(document.createTextNode(n));
        counts.appendChild(badge);
      });
      cover.appendChild(counts);
    }

    var content = el('div', 'app-card__content');
    var text = el('div', 'app-card__text');
    text.appendChild(el('h3', 'app-card__name', app.name));
    text.appendChild(el('p', 'app-card__desc', local(app.tagline)));
    content.appendChild(appIcon(app));
    content.appendChild(text);

    var footer = el('div', 'app-card__footer');
    footer.appendChild(platformList(app));
    if (app.github) {
      var link = el('a', 'app-card__github', 'GitHub');
      link.href = app.github;
      link.target = '_blank';
      link.rel = 'noopener';
      link.setAttribute('aria-label', app.name + ' — ' + t('apps.github'));
      link.appendChild(icon('arrow'));
      footer.appendChild(link);
    }

    [open, cover, content, footer].forEach(function (n) { article.appendChild(n); });
    return article;
  }

  function renderGrid(visible) {
    grid.textContent = '';
    apps.forEach(function (app, i) {
      var node = card(app, i);
      if (visible) node.classList.add('is-visible');
      grid.appendChild(node);
    });
  }

  /* ---------- Viewer ---------- */
  var ui = {};
  ['track', 'thumbs', 'prev', 'next', 'counter', 'icon', 'name', 'tagline', 'platforms', 'desc', 'github', 'close', 'stage']
    .forEach(function (key) { ui[key] = dialog.querySelector('[data-viewer-' + key + ']'); });
  var active = 0;
  var total = 0;

  function select(index) {
    active = index;
    Array.prototype.forEach.call(ui.track.children, function (slide, i) {
      var v = slide.querySelector('video');
      if (v && i !== index) v.pause();
    });
    Array.prototype.forEach.call(ui.thumbs.children, function (thumb, i) {
      thumb.setAttribute('aria-current', String(i === index));
      if (i === index) {
        ui.thumbs.scrollLeft = thumb.offsetLeft - (ui.thumbs.clientWidth - thumb.offsetWidth) / 2;
      }
    });
    ui.prev.disabled = index === 0;
    ui.next.disabled = index === total - 1;
    ui.counter.textContent = (index + 1) + ' / ' + total;
  }

  function goTo(index, instant) {
    if (index < 0 || index >= total) return;
    ui.track.scrollTo({
      left: index * ui.track.clientWidth,
      behavior: instant || reduceMotion.matches ? 'auto' : 'smooth'
    });
    select(index);
  }

  function show(app) {
    var media = app.media || [];
    total = media.length;
    ui.track.textContent = '';
    ui.thumbs.textContent = '';

    media.forEach(function (item, i) {
      var label = local(item.alt) || app.name + ' ' + (i + 1);
      var slide = el('div', 'viewer__slide');
      if (item.type === 'video') {
        var v = video(item);
        v.controls = true;
        v.setAttribute('aria-label', label);
        slide.appendChild(v);
      } else {
        slide.appendChild(image(local(item.src), label));
      }
      ui.track.appendChild(slide);

      var thumb = el('button', 'viewer__thumb');
      thumb.type = 'button';
      thumb.setAttribute('aria-label', label);
      if (item.type !== 'video') thumb.appendChild(image(local(item.src), ''));
      else {
        if (item.poster) thumb.appendChild(image(local(item.poster), ''));
        thumb.appendChild(icon('video', 'viewer__play'));
      }
      thumb.addEventListener('click', function () { goTo(i); });
      ui.thumbs.appendChild(thumb);
    });

    ui.stage.hidden = !total;
    ui.thumbs.hidden = ui.prev.hidden = ui.next.hidden = ui.counter.hidden = total < 2;

    ui.icon.replaceChildren(appIcon(app));
    ui.name.textContent = app.name;
    ui.tagline.textContent = local(app.tagline);
    ui.platforms.replaceChildren(platformList(app));
    ui.desc.textContent = local(app.description);
    ui.desc.hidden = !ui.desc.textContent;
    ui.github.hidden = !app.github;
    if (app.github) ui.github.href = app.github;

    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('viewer-open');
    if (total) goTo(0, true);
    history.replaceState(null, '', '#apps/' + app.id);
  }

  ui.prev.addEventListener('click', function () { goTo(active - 1); });
  ui.next.addEventListener('click', function () { goTo(active + 1); });
  ui.close.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'VIDEO') return; // arrows seek inside a focused video
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1); }
  });
  dialog.addEventListener('close', function () {
    ui.track.textContent = ''; // stops playback and downloads
    document.body.classList.remove('viewer-open');
    history.replaceState(null, '', '#apps');
  });

  // Follow swipes once the scroll settles
  var settle;
  ui.track.addEventListener('scroll', function () {
    clearTimeout(settle);
    settle = setTimeout(function () {
      if (!dialog.open || !total) return;
      var index = Math.round(ui.track.scrollLeft / ui.track.clientWidth);
      if (index !== active) select(index);
    }, 90);
  }, { passive: true });
  window.addEventListener('resize', function () { if (dialog.open && total) goTo(active, true); });

  /* ---------- Switch the section on ---------- */
  document.querySelectorAll('[data-apps-nav]').forEach(function (item) {
    var link = el('a', item.className.replace('is-soon', '').trim());
    link.href = '#apps';
    link.appendChild(item.querySelector('[data-i18n="nav.apps"]'));
    item.replaceWith(link);
  });
  renderGrid(false);
  section.hidden = false;
  if (window.i18n) window.i18n.onChange(function () { renderGrid(true); });

  function openFromHash() {
    var match = /^#apps\/(.+)$/.exec(location.hash);
    var app = match && apps.filter(function (a) { return a.id === match[1]; })[0];
    if (!app || dialog.open) return;
    section.scrollIntoView({ behavior: 'auto' });
    show(app);
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();
