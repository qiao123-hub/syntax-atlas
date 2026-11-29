/* 学习路径页 */
(function () {
  'use strict';
  var S = window.SYNTAX;
  var TRACKS = S.TRACKS;
  var current = TRACKS[0].id;

  function langChip(id) {
    var l = S.langById(id);
    if (!l) return '';
    return '<a class="chip chip--accent" style="padding:5px 9px;font-size:10px" href="language.html?lang=' + l.id + '">' + S.esc(l.name) + ' 课程 →</a>';
  }

  function renderRail() {
    var rail = document.getElementById('pathRail');
    rail.innerHTML = TRACKS.map(function (t) {
      return '<button type="button" data-track="' + t.id + '" class="' + (t.id === current ? 'on' : '') + '">' +
        S.esc(t.name) + '<small>' + t.no + ' / ' + S.esc(t.en) + '</small></button>';
    }).join('');
  }

  function renderBody() {
    var t = TRACKS.filter(function (x) { return x.id === current; })[0] || TRACKS[0];
    var body = document.getElementById('pathBody');

    var facts = t.facts.map(function (f) {
      return '<div class="path-fact"><dt>' + S.esc(f.k) + '</dt><dd>' + S.esc(f.v) + '</dd></div>';
    }).join('');

    var timeline = t.stages.map(function (s) {
      return '<div class="tl-item">' +
        '<span class="tl-item__week">' + S.esc(s.week) + '</span>' +
        '<span class="tl-item__dot"></span>' +
        '<div class="tl-item__body">' +
          '<h3>' + S.esc(s.title) + '</h3>' +
          '<p>' + S.esc(s.desc) + '</p>' +
          '<div class="tl-item__langs">' + (s.langs || []).map(langChip).join('') + '</div>' +
          '<div class="tl-item__out"><b>交付</b>' + S.esc(s.output) + '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    body.innerHTML =
      '<div class="path-body__head">' +
        '<div><div class="eyebrow">方向 ' + t.no + ' / ' + S.esc(t.en) + '</div>' +
        '<h2>' + S.esc(t.name) + '</h2><p>' + S.esc(t.desc) + '</p></div>' +
      '</div>' +
      '<dl class="path-facts">' + facts + '</dl>' +
      '<div class="timeline">' + timeline + '</div>' +
      '<div class="path-note"><b>这条路的常见坑：</b>' + t.pitfalls.join('；') + '。</div>' +
      '<div style="margin-top:26px;display:flex;gap:10px;flex-wrap:wrap">' +
        t.langs.map(langChip).join('') +
        '<a class="link-arw" style="margin-left:auto" href="catalog.html?cat=' + t.id + '">查看相关课程 <span>→</span></a>' +
      '</div>';
  }

  function select(id, push) {
    current = id;
    Array.prototype.forEach.call(document.querySelectorAll('[data-track]'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-track') === id);
    });
    renderBody();
    if (push && history.replaceState) history.replaceState(null, '', '#' + id);
    window.scrollTo({ top: document.querySelector('.path-layout').offsetTop - 90, behavior: 'smooth' });
  }

  renderRail();
  var hash = (location.hash || '').replace('#', '');
  if (hash && TRACKS.some(function (t) { return t.id === hash; })) current = hash;
  if (hash) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-track]'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-track') === current);
    });
  }
  renderBody();

  document.getElementById('pathRail').addEventListener('click', function (e) {
    var b = e.target.closest('[data-track]');
    if (b) select(b.getAttribute('data-track'), true);
  });

  window.addEventListener('hashchange', function () {
    var id = (location.hash || '').replace('#', '');
    if (id && id !== current && TRACKS.some(function (t) { return t.id === id; })) {
      select(id, false);
    }
  });
})();
