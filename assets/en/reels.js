/*
 * Plays the short clips of the homepage inside the page.
 * YouTube is contacted only after a visitor presses a clip. Without this file (or in an old browser)
 * the same links simply open YouTube.
 */
(function () {
  'use strict';
  if (typeof HTMLDialogElement !== 'function' || !HTMLDialogElement.prototype.showModal) return;
  var box = null, from = null, fromTop = 0;

  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function build() {
    box = make('dialog', 'reel');
    box.dir = 'ltr';
    box.lang = 'en';
    box.setAttribute('aria-labelledby', 'reel-name');
    var bar = make('div', 'reel-bar'), name = make('h2', '', ''), close = make('button', '', 'Close');
    name.id = 'reel-name';
    close.type = 'button';
    close.addEventListener('click', function () { box.close(); });
    bar.append(name, close);
    var out = make('a', 'reel-out', 'Open the clip on YouTube');
    out.target = '_blank';
    out.rel = 'noopener';
    box.append(bar, make('div', 'reel-film'), out);
    /* a press on the dark area around the clip closes it */
    box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
    window.addEventListener('pagehide', function () { if (box.open) box.close(); });
    box.addEventListener('close', function () {
      if (box.open) return;
      box.querySelector('.reel-film').textContent = '';
      document.documentElement.classList.remove('reel-open');
      if (from && from.isConnected) {
        from.focus({ preventScroll: true });
        window.scrollTo({ top: fromTop, behavior: 'instant' });
      }
      from = null;
    });
    document.body.append(box);
  }

  function play(link, id) {
    if (!box) build();
    from = link;
    fromTop = window.scrollY;
    var title = (link.innerText || '').replace(/\s*\n\s*/g, ', ').trim();
    box.querySelector('h2').textContent = title;
    box.querySelector('.reel-out').href = link.href;
    var film = document.createElement('iframe');
    film.title = title;
    film.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    film.allowFullscreen = true;
    film.referrerPolicy = 'strict-origin-when-cross-origin';
    film.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0&hl=en';
    box.querySelector('.reel-film').replaceChildren(film);
    document.documentElement.classList.add('reel-open');
    box.showModal();
    box.querySelector('button').focus();
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest && e.target.closest('#reels-row a[href]');
    var id = link && /^https:\/\/www\.youtube\.com\/(?:shorts\/|watch\?v=)([\w-]{11})$/.exec(link.href);
    if (!id) return;
    e.preventDefault();
    play(link, id[1]);
  });
})();
