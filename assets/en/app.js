/*
 * Motrahmoon site runtime. Written for this site; no dependencies, no eval.
 *
 * Every page arrives as finished HTML. This file attaches the page's logic to that HTML
 * and then changes only the parts that depend on state, so focus, the text caret, open
 * <details> and the scroll position are never lost.
 *
 * Template nodes (made by build.mjs):
 *   "text"                         fixed text
 *   3                              the next 3 DOM nodes never change, leave them alone
 *   [0, parts]                     text with holes
 *   [1, tag, fixed, live, on, kids] element: fixed attributes, attributes with holes, events, children
 *   [2, path, kids]                shown only while the value is true
 *   [3, path, name, kids]          repeated for every item of a list
 *   [4, component, props]          Header or Footer
 * parts: a string is literal text, an array is a path into the page's values.
 */
(function (root) {
  'use strict';

  var SVG = 'http://www.w3.org/2000/svg';
  var FILES = { Main: 'index', Field: 'gallery', English: 'abroad' };
  var pages = {};

  /* ---------- values (also used by build.mjs to write the HTML) ---------- */

  function get(scope, path) {
    var v = scope;
    for (var i = 0; i < path.length; i++) {
      if (v === null || v === undefined) return undefined;
      v = v[path[i]];
    }
    return v;
  }

  function show(v) { return v === null || v === undefined || v === true || v === false ? '' : String(v); }

  function text(parts, scope) {
    var out = '';
    for (var i = 0; i < parts.length; i++) out += typeof parts[i] === 'string' ? parts[i] : show(get(scope, parts[i]));
    return out;
  }

  /* 'Donate.dc.html' in the design is 'donate.html' on the site. The other language is one folder down or up. */
  function link(url) {
    return url.replace(/^(en\/|\.\.\/)?([A-Z][A-Za-z]*)\.dc\.html/, function (all, folder, name) { return (folder || '') + (FILES[name] || name.toLowerCase()) + '.html'; });
  }

  /* Returns the attribute's text, or null when the attribute should not be there. */
  function attr(name, parts, scope) {
    var v;
    if (parts.length === 1 && typeof parts[0] !== 'string') {
      v = get(scope, parts[0]);
      if (v === null || v === undefined) return null;
      if (v === true || v === false) {
        if (name.slice(0, 5) === 'aria-') return String(v);
        return v ? '' : null;
      }
      v = String(v);
    } else v = text(parts, scope);
    return name === 'href' ? link(v) : v;
  }

  /* ---------- page logic base class ---------- */

  function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  }
  /* Validate grouping before removing separators. Keep the original field value and caret. */
  DCLogic.digits = function (s) {
    return s.replace(/[\u200e\u200f\u061c]/g, '').replace(/[٠-٩۰-۹]/g, function (d) {
      return String(d.charCodeAt(0) & 15);
    });
  };
  DCLogic.numberText = function (raw) {
    if (typeof raw !== 'string') return null;
    if (raw === '') return '';
    if (/[\r\n]/.test(raw)) return null;
    var s = raw.replace(/^[\s\u200e\u200f\u061c]+|[\s\u200e\u200f\u061c]+$/g, '');
    if (/[\u200e\u200f\u061c]/.test(s)) return null;
    s = DCLogic.digits(s).replace(/٫/g, '.');
    if (!/^(?:\d+|\d{1,3}([,٬، \u00a0\u202f])\d{3}(?:\1\d{3})*)(?:\.\d+)?$/.test(s)) return null;
    return s.replace(/[,٬، \u00a0\u202f]/g, '');
  };
  DCLogic.whole = function (raw, digits) {
    var s = DCLogic.numberText(raw);
    return s && s.length <= digits && /^\d+$/.test(s) && Number(s) > 0 ? Number(s) : null;
  };
  DCLogic.pounds = function (custom, preset) {
    return custom === '' ? preset : DCLogic.whole(custom, 9);
  };
  /* A length-limited field can end in half a surrogate pair. Encode it like a browser URL. */
  DCLogic.occasions = ['Ongoing charity, sadaqah jariyah', 'Charity for someone who has died', 'Wedding gift', 'New baby gift', 'Ramadan gift', 'Mother’s Day gift'];
  DCLogic.person = function (value) {
    return value.replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '').trim();
  };
  DCLogic.encode = function (value) {
    return encodeURIComponent(value.replace(/[\uD800-\uDFFF]/gu, '\uFFFD'));
  };

  /* Draws a gift or share card as a picture on the visitor's device. Nothing is uploaded, and no amount is ever drawn.
     Returns 'saved', 'shared' or 'no'. */
  DCLogic.card = async function (card) {
    try {
      var W = 1080, font = 'Alexandria, Tahoma, sans-serif';
      if (document.fonts) await Promise.all(['500 40px ', '700 60px '].map(function (f) { return document.fonts.load(f + font, 'Motrahmoon'); }));
      var load = function (src) {
        return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; });
      };
      var logo = await load(card.logo), photo = card.photo ? await load(card.photo) : null;
      var canvas = document.createElement('canvas'), g = canvas.getContext('2d');
      var wrap = function (text, size, weight, color, gap) {
        g.font = weight + ' ' + size + 'px ' + font;
        var rows = [], row = '';
        text.split(/\s+/).forEach(function (word) {
          if (row && g.measureText(row + ' ' + word).width > 800) { rows.push(row); row = ''; }
          row = row ? row + ' ' + word : word;
          while (g.measureText(row).width > 800) {
            var letters = Array.from(row), n = letters.length;
            while (n > 1 && g.measureText(letters.slice(0, n).join('')).width > 800) n--;
            rows.push(letters.slice(0, n).join('')); row = letters.slice(n).join('');
          }
        });
        if (row) rows.push(row);
        return { rows: rows, size: size, weight: weight, color: color, gap: gap, tall: rows.length * size * 1.6 + gap };
      };
      var parts = [];
      if (card.small) parts.push(wrap(card.small, 40, 500, '#4A625C', 14));
      parts.push(wrap(card.title, 68, 700, '#00574B', 24));
      card.lines.forEach(function (line) { parts.push(wrap(line, 42, 500, '#35564F', 10)); });
      parts.push(wrap('Motrahmoon Charity Association, registered under no. 2615', 32, 500, '#4A625C', 0));
      var top = photo ? 620 : 0, inner = parts.reduce(function (sum, x) { return sum + x.tall; }, 0);
      var H = Math.max(1080, Math.ceil(top + 40 + 60 + 180 + 40 + inner + 60 + 40));
      canvas.width = W; canvas.height = H;
      g.fillStyle = '#F9A826'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#FFFFFF'; g.fillRect(40, 40, W - 80, H - 80);
      if (photo) {
        var k = Math.max((W - 80) / photo.width, 620 / photo.height), w = (W - 80) / k, h = 620 / k;
        g.drawImage(photo, (photo.width - w) / 2, (photo.height - h) / 4, w, h, 40, 40, W - 80, 620);
      }
      var y = top + 40 + Math.max(50, (H - top - 80 - 180 - 40 - inner) / 2);
      var lw = 180 * logo.width / logo.height;
      g.drawImage(logo, (W - lw) / 2, y, lw, 180); y += 220;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'ltr';
      parts.forEach(function (x) {
        g.font = x.weight + ' ' + x.size + 'px ' + font; g.fillStyle = x.color;
        x.rows.forEach(function (row) { g.fillText(row, W / 2, y + x.size * 0.8); y += x.size * 1.6; });
        y += x.gap;
      });
      var blob = await new Promise(function (ok) { canvas.toBlob(ok, 'image/png'); });
      if (!blob) return 'no';
      var file = typeof File === 'function' ? new File([blob], 'motrahmoon-card.png', { type: 'image/png' }) : null;
      if (file && matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file] }); return 'shared'; }
        catch (e) { if (e && e.name === 'AbortError') return ''; }
      }
      var link = document.createElement('a'), url = URL.createObjectURL(blob);
      link.href = url; link.download = 'motrahmoon-card.png';
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
      return 'saved';
    } catch (_) { return 'no'; }
  };

  /* A real link works with keyboard, middle-click, a new tab and blocked storage.
     Fragments never go to the server. Keep names and calculator inputs out of links. */
  DCLogic.give = function (project, amount, extra, page) {
    var params = new URLSearchParams({ choose: project });
    if (amount != null) params.set('amount', String(amount));
    if (extra) {
      if (extra.gift) params.set('gift', extra.occasion || '1');
      if (extra.all) params.set('all', '1');
      if (extra.calculated) params.set('calculated', '1');
      if (extra.method) params.set('method', extra.method);
      if (extra.zakat) params.set('zakat', '1');
      if (extra.monthly) params.set('monthly', '1');
    }
    return (page || 'donate.html') + '#' + params;
  };
  /* Project, occasion and method names in the other language -> this one. The build fills this list. */
  DCLogic.words = {"وصلة مياه":"Water connection","بئر مياه":"Water well","سقف لبيت":"Roof for a home","شنطة غذائية":"Food bag","دفء الشتاء":"Winter warmth","حيث الحاجة أكبر":"Where it is needed most","زكاة المال":"Zakat","بناء مسجد":"Building a mosque","دار تحفيظ":"Quran school","أجهزة طبية":"Medical devices","عملية جراحية":"Surgery","إطعام في غزة":"Food in Gaza","تجهيز عروسة":"Appliances for a bride","حملة المدارس":"School campaign","صدقة جارية":"Ongoing charity, sadaqah jariyah","صدقة عن متوفى":"Charity for someone who has died","هدية زواج":"Wedding gift","هدية مولود":"New baby gift","هدية رمضان":"Ramadan gift","هدية عيد الأم":"Mother’s Day gift","تحويل بنكي":"Bank transfer","إنستا باي":"InstaPay","فودافون كاش":"Vodafone Cash"};
  DCLogic.word = function (value) { return value !== null && Object.hasOwn(DCLogic.words, value) ? DCLogic.words[value] : value; };
  DCLogic.previous = function (key) {
    if (typeof performance !== 'undefined' && performance.getEntriesByType?.('navigation')[0]?.type === 'navigate') return null;
    return typeof history !== 'undefined' && history.state && history.state[key];
  };
  DCLogic.take = function (key) {
    if (typeof location !== 'undefined' && location.hash.startsWith('#choose=')) {
      var params = new URLSearchParams(location.hash.slice(1));
      var amount = params.get('amount');
      return { project: DCLogic.word(params.get('choose')), amount: amount,
        choose: params.get('required') === '1' || amount === '' || params.getAll('amount').length > 1,
        gift: params.has('gift'), occasion: DCLogic.word(params.get('gift')), all: params.has('all'),
        calculated: params.get('calculated') === '1', method: DCLogic.word(params.get('method')),
        zakat: params.get('zakat') === '1', monthly: params.get('monthly') === '1' };
    }
    // Chromium can reuse the last entry for a fresh trip to the same bare URL.
    return DCLogic.previous(key) || {};
  };
  // Only a calculator result can exceed the manual nine-digit limit.
  DCLogic.carried = function (choice) {
    if (choice.choose || typeof choice.amount !== 'string') return null;
    if (choice.calculated && /^[1-9]\d{9,20}$/.test(choice.amount)) {
      var result = BigInt(choice.amount);
      // All three gold weights and all three cash fields at the calculator maximum.
      return result <= 750000000007500000000n ? result : null;
    }
    return DCLogic.whole(choice.amount, 9);
  };
  DCLogic.remember = function (key, value) {
    try {
      var state = Object.assign({}, history.state);
      state[key] = value;
      // Remove the incoming amount from the address once this history entry owns it.
      if (location.hash.startsWith('#choose=')) history.replaceState(state, '', location.pathname + location.search);
      else history.replaceState(state, '');
    } catch (_) {}
  };

  DCLogic.prototype.setState = function (change, done) {
    (this.$queue = this.$queue || []).push([change, done]);
    schedule(this);
  };
  DCLogic.prototype.forceUpdate = function (done) { this.setState(null, done); };
  DCLogic.prototype.renderVals = function () { return {}; };

  function schedule(c) {
    if (c.$waiting || !c.$block) return;
    c.$waiting = true;
    Promise.resolve().then(function () { c.$waiting = false; flush(c); });
  }

  function applyQueue(c) {
    var queue = c.$queue || [], done = [];
    c.$queue = [];
    queue.forEach(function (q) {
      var change = typeof q[0] === 'function' ? q[0](c.state, c.props) : q[0];
      if (change) c.state = Object.assign({}, c.state, change);
      if (q[1]) done.push(q[1]);
    });
    return done;
  }

  function flush(c, oldProps) {
    if (c.$gone) return;
    var before = c.state, done = applyQueue(c);
    c.$block.update(c.renderVals() || {});
    if (c.componentDidUpdate) c.componentDidUpdate(oldProps || c.props, before);
    done.forEach(function (f) { f.call(c); });
  }

  /* ---------- DOM ---------- */
  /* A cursor is { p: parent, n: next node, keep: true while attaching to existing HTML, svg, ready: [] } */

  function is(node, mark) { return !!node && node.nodeType === 8 && node.data === mark; }

  function mismatch(c, wanted) {
    var n = c.n;
    throw new Error('The HTML does not match the template: wanted ' + wanted + ', found ' + (n ? n.nodeName + ' ' + String(n.data || '').slice(0, 40) : 'nothing') + ' in ' + c.p.nodeName);
  }

  function comment(c, mark) {
    if (c.keep) {
      if (!is(c.n, mark)) mismatch(c, mark);
      var old = c.n;
      c.n = old.nextSibling;
      return old;
    }
    return c.p.insertBefore(document.createComment(mark), c.n);
  }

  /* The "]" that closes the block the cursor is in. */
  function closing(node) {
    for (var depth = 0; node; node = node.nextSibling) {
      if (is(node, '[')) depth++;
      else if (is(node, ']') && depth-- === 0) return node;
    }
    return null;
  }

  function clear(from, to) {
    while (from && from !== to) { var next = from.nextSibling; from.parentNode.removeChild(from); from = next; }
  }

  function kids(list, scope, c) {
    var live = [];
    for (var i = 0; i < list.length; i++) {
      var made = make(list[i], scope, c);
      if (made) live.push(made);
    }
    return {
      update: function (s) { for (var i = 0; i < live.length; i++) live[i].update(s); },
      drop: function () { for (var i = 0; i < live.length; i++) if (live[i].drop) live[i].drop(); }
    };
  }

  function make(t, scope, c) {
    if (typeof t === 'number') {
      while (t--) { if (!c.n) mismatch(c, 'a fixed node'); c.n = c.n.nextSibling; }
      return null;
    }
    if (typeof t === 'string') { textNode(t, c); return null; }
    return [liveText, element, when, each, component][t[0]](t, scope, c);
  }

  function textNode(value, c) {
    var n;
    if (c.keep && c.n && c.n.nodeType === 3) {
      n = c.n;
      c.n = n.nextSibling;
      if (n.data !== value) n.data = value;
      return n;
    }
    if (c.keep && value.trim()) mismatch(c, 'text');
    return c.p.insertBefore(document.createTextNode(value), c.n);
  }

  function liveText(t, scope, c) {
    var last = text(t[1], scope), n;
    /* Between two "|" marks: one copy of the text for each screen size. Keep only the right one. */
    if (c.keep && is(c.n, '|')) {
      var first = c.n, end = first.nextSibling;
      while (end && !is(end, '|')) end = end.nextSibling;
      if (!end) mismatch(c, '|');
      c.n = end.nextSibling;
      clear(first, c.n);
      n = c.p.insertBefore(document.createTextNode(last), c.n);
      return { update: function (s) { var v = text(t[1], s); if (v !== last) n.data = last = v; } };
    }
    if (c.keep && !(c.n && c.n.nodeType === 3)) n = c.p.insertBefore(document.createTextNode(last), c.n);
    else n = textNode(last, c);
    return { update: function (s) { var v = text(t[1], s); if (v !== last) n.data = last = v; } };
  }

  function element(t, scope, c) {
    var tag = t[1], live = t[3] || {}, on = t[4] || {}, names = Object.keys(live), last = {}, calls = {}, n, control = null;
    var svg = c.svg || tag === 'svg', fresh = !c.keep, inner;
    if (fresh) {
      n = svg ? document.createElementNS(SVG, tag) : document.createElement(tag);
      for (var k in t[2]) n.setAttribute(k, t[2][k]);
    } else {
      n = c.n;
      if (!n || n.nodeType !== 1 || n.localName.toLowerCase() !== tag.toLowerCase()) mismatch(c, '<' + tag + '>');
      c.n = n.nextSibling;
      /* "mq-" and "wait" classes only guide the page before this script runs. */
      (n.getAttribute('class') || '').split(' ').forEach(function (x) { if (/^(mq-|wait$)/.test(x)) n.classList.remove(x); });
      if (n.getAttribute('class') === '') n.removeAttribute('class');
    }
    if (live.value && /^(input|textarea|select)$/.test(tag)) {
      control = live.value;
      names.splice(names.indexOf('value'), 1);
    }
    names.forEach(function (name) { last[name] = n.getAttribute(name); });

    function attributes(s) {
      names.forEach(function (name) {
        var v = attr(name, live[name], s);
        if (v === last[name]) return;
        last[name] = v;
        if (v === null) n.removeAttribute(name); else n.setAttribute(name, v);
      });
      for (var e in on) calls[e] = get(s, on[e]);
    }
    function value(s) {
      if (!control) return;
      var v = text(control, s);
      if (n.value !== v) n.value = v;
    }

    attributes(scope);
    inner = kids(t[5] || [], scope, { p: n, n: n.firstChild, keep: c.keep, svg: svg && tag !== 'foreignObject', ready: c.ready });
    value(scope);
    // A single-line input otherwise joins separate pasted amounts (e.g. 12 and 34).
    if (control && tag === 'input' && /^(numeric|decimal)$/.test(n.inputMode)) {
      n.addEventListener('paste', function (event) {
        var raw = event.clipboardData && event.clipboardData.getData('text/plain');
        if (!raw || !/[\r\n]/.test(raw)) return;
        event.preventDefault();
        n.setRangeText(raw.replace(/\r\n?|\n/g, '↵'), n.selectionStart, n.selectionEnd, 'end');
        n.dispatchEvent(new Event('input', { bubbles: true }));
      });
    }
    Object.keys(on).forEach(function (e) {
      n.addEventListener(e, function (event) { if (typeof calls[e] === 'function') return calls[e](event); });
    });
    if (fresh) c.p.insertBefore(n, c.n);
    return { update: function (s) { attributes(s); inner.update(s); value(s); }, drop: inner.drop };
  }

  function when(t, scope, c) {
    var block = null, start = comment(c, '['), end;
    function open(s) {
      var add = { p: end.parentNode, n: end, keep: false, svg: c.svg, ready: [] };
      block = kids(t[2], s, add);
      return add.ready;
    }
    if (c.keep) {
      end = closing(c.n);
      if (!end) mismatch(c, ']');
      if (!get(scope, t[1])) clear(c.n, end);
      else if (c.n === end) push(c.ready, open(scope));
      else block = kids(t[2], scope, c);
      c.n = end.nextSibling;
    } else {
      if (get(scope, t[1])) block = kids(t[2], scope, c);
      end = comment(c, ']');
    }
    return {
      update: function (s) {
        if (!get(s, t[1])) {
          if (block) { block.drop(); clear(start.nextSibling, end); block = null; }
        } else if (block) block.update(s);
        else run(open(s));
      },
      drop: function () { if (block) block.drop(); }
    };
  }

  function each(t, scope, c) {
    var items = [], end;
    comment(c, '[');
    function inside(s, list, i) {
      var own = Object.create(s);
      own[t[2]] = list[i];
      own.$index = i;
      return own;
    }
    function add(s, list, i, cur) {
      var mark = comment(cur, ',');
      items.push({ mark: mark, block: kids(t[3], inside(s, list, i), cur) });
    }
    function rows(s) { var list = get(s, t[1]); return Array.isArray(list) ? list : []; }

    var list = rows(scope), i = 0;
    if (c.keep) {
      end = closing(c.n);
      if (!end) mismatch(c, ']');
      while (i < list.length && is(c.n, ',')) add(scope, list, i++, c);
      clear(c.n, end);
      var more = { p: end.parentNode, n: end, keep: false, svg: c.svg, ready: c.ready };
      while (i < list.length) add(scope, list, i++, more);
      c.n = end.nextSibling;
    } else {
      while (i < list.length) add(scope, list, i++, c);
      end = comment(c, ']');
    }
    return {
      update: function (s) {
        var list = rows(s), ready = [];
        while (items.length > list.length) {
          var gone = items.pop();
          gone.block.drop();
          clear(gone.mark, end);
        }
        for (var i = 0; i < items.length; i++) items[i].block.update(inside(s, list, i));
        var cur = { p: end.parentNode, n: end, keep: false, svg: c.svg, ready: ready };
        while (items.length < list.length) add(s, list, items.length, cur);
        run(ready);
      },
      drop: function () { items.forEach(function (x) { x.block.drop(); }); }
    };
  }

  function component(t, scope, c) {
    function props(s) { var p = {}; for (var k in t[2]) p[k] = attr(k, t[2][k], s); return p; }
    var now = props(scope), inst = start(t[1], now, c);
    return {
      update: function (s) {
        var next = props(s), old = now;
        if (Object.keys(next).every(function (k) { return next[k] === old[k]; })) return;
        inst.props = now = next;
        flush(inst, old);
      },
      drop: function () { stop(inst); }
    };
  }

  function start(name, props, c) {
    var page = pages[name], inst = new page.type(props);
    inst.props = props;
    applyQueue(inst);
    inst.$block = kids(page.template, inst.renderVals() || {}, c);
    c.ready.push(function () {
      if (inst.componentDidMount) inst.componentDidMount();
      if (inst.$queue && inst.$queue.length) schedule(inst);
    });
    return inst;
  }

  function stop(inst) {
    inst.$block.drop();
    inst.$gone = true;
    if (inst.componentWillUnmount) inst.componentWillUnmount();
  }

  function push(to, from) { from.forEach(function (f) { to.push(f); }); }
  function run(list) { list.forEach(function (f) { f(); }); }

  /* ---------- pictures: old browsers without WebP get the JPG or PNG ---------- */

  function plain(img) {
    if (/assets\/img\/[^?]+\.webp(?:\?.*)?$/.test(img.getAttribute('src') || '')) img.src = img.getAttribute('src').replace(/\.webp(?=\?|$)/, /logo/.test(img.src) ? '.png' : '.jpg');
  }

  /* ---------- public ---------- */

  root.Site = {
    get: get, text: text, attr: attr, link: link, pages: pages,
    page: function (name, template, define) { pages[name] = { template: template, type: define(DCLogic) }; },
    start: function (name) {
      document.addEventListener('error', function (e) { if (e.target && e.target.tagName === 'IMG') plain(e.target); }, true);
      Array.prototype.forEach.call(document.images, function (img) { if (img.complete && !img.naturalWidth && img.currentSrc) plain(img); });
      var app = document.getElementById('app'), ready = [];
      var page = start(name, {}, { p: app, n: app.firstChild, keep: true, svg: false, ready: ready });
      // History traversal can restore native control values silently after the page script ran.
      root.addEventListener('pageshow', function () {
        setTimeout(function () { page.forceUpdate(); }, 0);
      });
      run(ready);
      /* Changing the language, or going to "Give from abroad", keeps the chosen project and amount. */
      var carry = function (e) {
        var a = e.target.closest && e.target.closest('a[hreflang], a[href*="abroad.html"]');
        if (a && page.choice) a.href = a.getAttribute('href').split('#')[0] + page.choice();
      };
      ['pointerdown', 'focusin', 'click'].forEach(function (type) { app.addEventListener(type, carry, true); });
      app.querySelectorAll('[data-pending]').forEach(function (el) {
        el.disabled = false;
        el.removeAttribute('data-pending');
      });
      document.documentElement.setAttribute('data-ready', '');
    }
  };
})(typeof window === 'undefined' ? globalThis : window);
