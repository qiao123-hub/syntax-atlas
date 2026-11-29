/* 目录页：筛选、搜索、视图切换 */
(function () {
  'use strict';
  var S = window.SYNTAX;
  var LANGS = S.LANGS;
  var state = { q: '', cat: 'all', diff: 0, view: 'grid' };

  function diffBars(n) {
    var out = '<span class="diff diff--accent">';
    for (var i = 1; i <= 4; i++) out += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return out + '</span>';
  }

  function buildCats() {
    var host = document.getElementById('catFilters');
    var cats = (window.CATEGORIES || []).slice();
    host.insertAdjacentHTML('beforeend',
      '<button class="fbtn on" data-cat="all" type="button">全部</button>' +
      cats.map(function (c) {
        return '<button class="fbtn" data-cat="' + c.id + '" type="button">' + c.label + '</button>';
      }).join('')
    );
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]');
      if (!b) return;
      state.cat = b.getAttribute('data-cat');
      Array.prototype.forEach.call(host.querySelectorAll('.fbtn'), function (x) { x.classList.toggle('on', x === b); });
      render();
    });
  }

  function matches(l) {
    if (state.cat !== 'all' && (l.cats || []).indexOf(state.cat) === -1) return false;
    if (state.diff && l.difficulty !== state.diff) return false;
    if (!state.q) return true;
    var hay = [l.name, l.cn, l.positioning, l.blurb, (l.tags || []).join(' '), (l.cats || []).join(' ')].join(' ').toLowerCase();
    return hay.indexOf(state.q.toLowerCase()) > -1;
  }

  function card(l) {
    var idx = LANGS.indexOf(l) + 1;
    return '<a class="lang-card" href="language.html?lang=' + l.id + '">' +
      '<div class="lang-card__top">' +
        '<span class="lang-card__num">' + S.pad(idx) + '</span>' +
        '<span class="chip">' + S.esc(l.tags[0]) + '</span>' +
      '</div>' +
      '<div class="lang-card__name">' + S.esc(l.name) + '</div>' +
      '<div class="lang-card__cn">' + S.esc(l.cn) + '</div>' +
      '<p class="lang-card__desc">' + S.esc(l.positioning) + '</p>' +
      '<div class="lang-card__foot">' +
        '<span style="display:flex;align-items:center;gap:8px">' + diffBars(l.difficulty) + '<span style="color:var(--ink-3)">' + S.difficultyLabel(l.difficulty) + '</span></span>' +
        '<span>' + S.totalLessons(l) + ' 节</span>' +
      '</div>' +
    '</a>';
  }

  function row(l) {
    var idx = LANGS.indexOf(l) + 1;
    return '<a class="lang-row" href="language.html?lang=' + l.id + '">' +
      '<span class="lang-row__num">' + S.pad(idx) + '</span>' +
      '<span class="lang-row__name">' + S.esc(l.name) + '<small>' + S.esc(l.cn) + '</small></span>' +
      '<span class="lang-row__desc">' + S.esc(l.positioning) + '</span>' +
      '<span class="lang-row__meta">v' + S.esc(l.version) + '</span>' +
      '<span class="lang-row__meta">' + l.curriculum.length + ' 阶段 / ' + S.totalLessons(l) + ' 节</span>' +
      '<span class="lang-row__meta">' + diffBars(l.difficulty) + '</span>' +
    '</a>';
  }

  function render() {
    var list = LANGS.filter(matches);
    var body = document.getElementById('catalogBody');
    var count = document.getElementById('resultCount');
    count.textContent = list.length + ' 门语言' + (state.q ? ' · 关键词「' + state.q + '」' : '');

    if (!list.length) {
      body.innerHTML = '<div class="empty"><b>没有匹配的语言</b>换个关键词，或者把方向、难度重置为「全部」。</div>';
      return;
    }

    if (state.view === 'grid') {
      body.innerHTML = '<div class="lang-grid" style="margin-top:28px;border-top:1px solid var(--rule)">' + list.map(card).join('') + '</div>';
    } else {
      body.innerHTML = '<div class="lang-list" style="margin-top:14px">' + list.map(row).join('') + '</div>';
    }
  }

  function init() {
    buildCats();

    var q = document.getElementById('q');
    var timer;
    q.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = q.value.trim(); render(); }, 120);
    });

    var diffHost = document.getElementById('diffFilters');
    diffHost.addEventListener('click', function (e) {
      var b = e.target.closest('[data-diff]');
      if (!b) return;
      state.diff = parseInt(b.getAttribute('data-diff'), 10);
      Array.prototype.forEach.call(diffHost.querySelectorAll('.fbtn'), function (x) { x.classList.toggle('on', x === b); });
      render();
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-view]'), function (b) {
      b.addEventListener('click', function () {
        state.view = b.getAttribute('data-view');
        Array.prototype.forEach.call(document.querySelectorAll('[data-view]'), function (x) { x.classList.toggle('on', x === b); });
        render();
      });
    });

    var params = new URLSearchParams(location.search);
    if (params.get('cat')) {
      state.cat = params.get('cat');
      Array.prototype.forEach.call(document.querySelectorAll('[data-cat]'), function (x) {
        x.classList.toggle('on', x.getAttribute('data-cat') === state.cat);
      });
    }
    if (params.get('q')) { state.q = params.get('q'); q.value = state.q; }

    render();
  }

  init();
})();
