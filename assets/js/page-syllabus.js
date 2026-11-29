/* 课程总览 */
(function () {
  'use strict';
  var S = window.SYNTAX;
  var LANGS = S.LANGS;
  var MODULES = window.AI_MODULES || [];

  var totalLessons = 0, totalStages = 0;
  LANGS.forEach(function (l) {
    totalLessons += S.totalLessons(l);
    totalStages += l.curriculum.length;
  });

  var totalEl = document.getElementById('sylTotal');
  if (totalEl) totalEl.textContent = totalLessons;

  var stats = document.getElementById('sylStats');
  if (stats) {
    stats.innerHTML =
      '<div><b>' + LANGS.length + '</b><span>门语言</span></div>' +
      '<div><b>' + totalStages + '</b><span>个阶段</span></div>' +
      '<div><b>' + totalLessons + '</b><span>节课程</span></div>' +
      '<div><b>' + MODULES.reduce(function (n, m) { return n + m.lessons.length; }, 0) + '</b><span>节 AI 专项</span></div>' +
      '<div style="margin-left:auto"><button class="btn btn--ghost" type="button" onclick="window.print()" style="padding:9px 14px;font-size:12px">打印课程表</button></div>';
  }

  document.getElementById('sylGrid').innerHTML = LANGS.map(function (l, i) {
    var n = S.totalLessons(l);
    return '<details class="syl-lang">' +
      '<summary class="syl-lang__head">' +
        '<span class="syl-lang__no">' + S.pad(i + 1) + '</span>' +
        '<span class="syl-lang__name">' + S.esc(l.name) + '</span>' +
        '<span class="syl-lang__meta">' + n + ' 节 <a class="syl-lang__go" href="language.html?lang=' + l.id + '">↗</a></span>' +
      '</summary>' +
      '<div class="syl-lang__body">' +
      l.curriculum.map(function (st) {
        return '<div class="syl-stage">' +
          '<div class="syl-stage__name">' + S.esc(st.title) + '</div>' +
          '<ol class="syl-lessons">' +
            st.lessons.map(function (ls, j) {
              return '<li><span>' + String(j + 1).padStart(2, '0') + '</span>' + S.esc(ls.title) + '</li>';
            }).join('') +
          '</ol></div>';
      }).join('') +
      '</div></details>';
  }).join('');

  var aiHost = document.getElementById('sylAI');
  if (aiHost && MODULES.length) {
    aiHost.innerHTML = MODULES.map(function (m) {
      return '<article class="syl-lang">' +
        '<header class="syl-lang__head">' +
          '<span class="syl-lang__no">' + m.no + '</span>' +
          '<a class="syl-lang__name" href="ai.html#' + m.no + '">' + S.esc(m.title) + '</a>' +
          '<span class="syl-lang__meta">' + m.lessons.length + ' 节</span>' +
        '</header>' +
        '<ol class="syl-lessons" style="padding-left:0">' +
          m.lessons.map(function (ls, j) {
            return '<li><span>' + String(j + 1).padStart(2, '0') + '</span>' + S.esc(ls.title) + '</li>';
          }).join('') +
        '</ol></article>';
    }).join('');
  }
})();

/* 打印时展开全部语言 */
(function () {
  var opened = [];
  window.addEventListener('beforeprint', function () {
    opened = [];
    Array.prototype.forEach.call(document.querySelectorAll('details.syl-lang:not([open])'), function (d) {
      d.open = true;
      opened.push(d);
    });
  });
  window.addEventListener('afterprint', function () {
    opened.forEach(function (d) { d.open = false; });
    opened = [];
  });
})();
