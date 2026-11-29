/* 首页渲染 */
(function () {
  'use strict';
  var S = window.SYNTAX;
  var LANGS = S.LANGS;
  var TRACKS = S.TRACKS;

  function diffBars(n) {
    var out = '<span class="diff">';
    for (var i = 1; i <= 4; i++) out += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return out + '</span>';
  }

  function langName(id) {
    var l = S.langById(id);
    return l ? l.name : id;
  }

  function renderTracks() {
    var host = document.getElementById('trackList');
    if (!host) return;
    host.innerHTML = TRACKS.map(function (t) {
      return '<a class="track-row" href="paths.html#' + t.id + '">' +
        '<span class="track-row__num">' + t.no + '</span>' +
        '<div>' +
          '<div class="track-row__name">' + S.esc(t.name) + '</div>' +
          '<div class="track-row__desc">' + S.esc(t.desc) + '</div>' +
          '<div class="track-row__langs">' + t.langs.map(langName).join(' / ') + '</div>' +
        '</div>' +
        '<span class="track-row__arw">↗</span>' +
      '</a>';
    }).join('');
  }

  function renderFeatured() {
    var host = document.getElementById('featuredList');
    if (!host) return;
    var ids = ['python', 'typescript', 'rust', 'go', 'kotlin', 'sql'];
    host.innerHTML = ids.map(function (id) {
      var l = S.langById(id);
      if (!l) return '';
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
          '<span>' + diffBars(l.difficulty) + '</span>' +
          '<span>' + S.totalLessons(l) + ' 节 · ' + l.curriculum.length + ' 阶段</span>' +
        '</div>' +
      '</a>';
    }).join('');
  }

  function renderAI() {
    var host = document.getElementById('aiModuleList');
    if (!host) return;
    host.innerHTML = (window.AI_MODULES || []).map(function (m) {
      return '<a class="dark-list__row" href="ai.html#' + m.no + '">' +
        '<span class="dark-list__num">' + m.no + '</span>' +
        '<span class="dark-list__name">' + S.esc(m.title) + '</span>' +
        '<span class="dark-list__meta">' + S.esc(m.meta) + '</span>' +
      '</a>';
    }).join('');
  }

  function fillStats() {
    var langEl = document.getElementById('statLangs');
    var lessonEl = document.getElementById('statLessons');
    var total = 0;
    LANGS.forEach(function (l) { total += S.totalLessons(l); });
    if (langEl) langEl.innerHTML = LANGS.length + '<small>门</small>';
    if (lessonEl) lessonEl.innerHTML = total + '<small>节</small>';
  }

  renderTracks();
  renderFeatured();
  renderAI();
  fillStats();
})();
