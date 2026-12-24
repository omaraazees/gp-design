/* Puts one language into a template. Every text in a template carries data-t="{key}": the key says which value it shows.
   {e.0.t} is a value, {^h.work} the same value in capitals. A text without a value in that language hides with its own row.
   fillTemplate(root, content.resume or content.letter, 'de'); fillTemplate(root) goes back to the sample in the HTML. */
function fillTemplate(root, content, lang) {
  var els = [].slice.call(root.querySelectorAll('[data-t]')), page = root.querySelector('.sheet') || root;
  root.querySelectorAll('[data-off]').forEach(function (e) { e.style.display = e.getAttribute('data-off'); e.removeAttribute('data-off'); });
  function get(k) { return k.split('.').reduce(function (o, p) { return o == null ? o : o[p]; }, content); }
  els.forEach(function (e) {
    if (e._t === undefined) e._t = e.innerHTML;
    if (!content) { e.innerHTML = e._t; return; }
    var missing = false;
    var v = e.getAttribute('data-t').replace(/\{(\^?)([\w.]+)\}/g, function (_, up, k) {
      var x = get(k); if (x == null || x === '') { missing = true; return ''; }
      return up ? String(x).toLocaleUpperCase(lang) : x;
    });
    e.textContent = missing ? '' : v;
  });
  function shown(x) { return x.textContent.trim() && !x.closest('[data-off]'); }
  function hide() {
    rows();
    // a section title or label whose own rows are all gone goes too
    els.forEach(function (e) {
      if (!/^\{\^?[hl]\.\w+\}:?$/.test(e.getAttribute('data-t')) || !shown(e)) return;
      var n = e.parentElement;
      while (n !== page && n.querySelectorAll('[data-t]').length < 2) n = n.parentElement;
      if (n !== page && ![].some.call(n.querySelectorAll('[data-t]'), function (x) { return x !== e && shown(x); })) e.textContent = '';
    });
    rows();
  }
  function rows() {
    els.forEach(function (e) {
      if (e.textContent.trim()) return;
      var n = e;
      while (n.parentElement && n.parentElement !== page && ![].some.call(n.parentElement.querySelectorAll('[data-t]'), function (x) { return x.textContent.trim(); })) n = n.parentElement;
      if (!n.hasAttribute('data-off')) { n.setAttribute('data-off', n.style.display); n.style.display = 'none'; }
    });
  }
  if (content) hide();
  // Fonts the product adds per language. Titles and text in Cyrillic and Thai have their own rules: .sheet:lang() [data-f]
  var d = root.ownerDocument, add = { ar: 'Tajawal', 'zh-cn': 'Noto Sans SC' }[lang], web = add || { ru: 'Oswald', uk: 'Oswald', bg: 'Oswald', kk: 'Oswald', mn: 'Oswald', th: 'Noto Sans Thai|Sarabun' }[lang];
  els.forEach(function (e) {
    if (e._f === undefined) e._f = e.style.fontFamily;
    e.style.fontFamily = e._f;
    if (add) { var f = d.defaultView.getComputedStyle(e).fontFamily.split(','); f.splice(1, 0, '"' + add + '"'); e.style.setProperty('font-family', f.join(','), 'important'); }
  });
  if (web && !d.querySelector('[data-lang-font="' + web + '"]')) {
    var l = d.createElement('link'); l.rel = 'stylesheet'; l.setAttribute('data-lang-font', web);
    l.href = 'https://fonts.googleapis.com/css2?' + web.split('|').map(function (w) { return 'family=' + w.replace(/ /g, '+') + (w === 'Tajawal' ? ':wght@300;400;500;700' : w === 'Sarabun' ? ':wght@300;400;500;600;700' : w === 'Oswald' ? ':wght@300..700' : ':wght@300..800'); }).join('&') + '&display=swap';
    d.head.appendChild(l);
  }
  var rtl = /^(ar|fa|he)$/.test(lang || '');
  page.setAttribute('lang', lang || 'en');
  if (rtl) page.setAttribute('dir', 'rtl'); else page.removeAttribute('dir');   // each template has its own right to left rules: .sheet[dir="rtl"] [data-r]
  // One page only, as in the product: rows that fall below the page go.
  page._n = (page._n || 0) + 1;
  var run = page._n;
  function fit() {
    if (!content || page._n !== run) return;
    var r = page.getBoundingClientRect(), k = r.width / 794;
    if (!k) return;
    var low = els.filter(function (e) { var b = e.getBoundingClientRect(); return b.height && b.bottom - r.top > 1123 * k; });
    low.forEach(function (e) { e.textContent = ''; });
    if (low.length) hide();
  }
  if (d.fonts) { d.fonts.ready.then(fit); d.fonts.load('16px ' + (web ? '"' + web.split('|')[0] + '"' : 'serif')).then(function () { setTimeout(fit, 60); }); } else fit();
}
