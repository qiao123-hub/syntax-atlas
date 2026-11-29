/* 计算机基础页渲染 */
(function () {
  'use strict';

  var F = window.FOUNDATIONS;
  if (!F) return;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function mins(t) {
    var m = /(\d+)/.exec(t || '');
    return m ? Number(m[1]) : 50;
  }

  var total = 0;
  F.chapters.forEach(function (c) { total += c.lessons.length; });
  var totalMin = 0;
  F.chapters.forEach(function (c) {
    c.lessons.forEach(function (l) { totalMin += mins(l.time); });
  });

  var stats = document.getElementById('fdStats');
  if (stats) {
    stats.innerHTML =
      '<div><b>' + F.chapters.length + '</b><span>个章节</span></div>' +
      '<div><b>' + total + '</b><span>节课</span></div>' +
      '<div><b>' + Math.round(totalMin / 60) + '</b><span>小时</span></div>';
  }

  var nextCard = '<a class="fd-card" href="paths.html" style="background:var(--paper-2)">' +
    '<span class="fd-card__no">08 / NEXT</span>' +
    '<span class="fd-card__title">接下来学什么</span>' +
    '<span class="fd-card__desc">按方向选一条路径，把这里学的机制落到具体语言与项目上。</span>' +
    '<span class="fd-card__meta">8 条路径</span></a>';

  var grid = document.getElementById('fdGrid');
  if (grid) {
    grid.innerHTML = F.chapters.map(function (c, i) {
      return '<a class="fd-card" href="#ch' + c.no + '">' +
        '<span class="fd-card__no">' + esc(c.no) + ' / ' + esc(c.en) + '</span>' +
        '<span class="fd-card__title">' + esc(c.title) + '</span>' +
        '<span class="fd-card__desc">' + esc(c.desc) + '</span>' +
        '<span class="fd-card__meta">' + c.lessons.length + ' 节</span>' +
      '</a>';
    }).join('') + nextCard;
  }

  var wrap = document.getElementById('fdChapters');
  if (!wrap) return;

  wrap.innerHTML = F.chapters.map(function (c, ci) {
    var items = c.lessons.map(function (l, li) {
      var open = (ci === 0 && li === 0) ? ' open' : '';
      return '<details class="fd-lesson"' + open + '>' +
        '<summary>' +
          '<span class="fd-lesson__no">' + esc(c.no) + '.' + String(li + 1).padStart(2, '0') + '</span>' +
          '<span class="fd-lesson__title">' + esc(l.title) + '</span>' +
          '<span class="fd-lesson__time">' + esc(l.time) + '</span>' +
          '<span class="lesson__plus" aria-hidden="true"></span>' +
        '</summary>' +
        '<div class="fd-body">' +
          '<p class="fd-intro">' + esc(l.intro) + '</p>' +
          '<ul class="fd-points">' + (l.points || []).map(function (p) {
            return '<li>' + esc(p) + '</li>';
          }).join('') + '</ul>' +
          (l.note ? '<div class="fd-note">' + esc(l.note) + '</div>' : '') +
          (l.hw ? '<div class="fd-hw"><b>动手</b>' + esc(l.hw) + '</div>' : '') +
        '</div>' +
      '</details>';
    }).join('');

    return '<section class="fd-sec" id="ch' + esc(c.no) + '">' +
      '<div class="fd-sec__head">' +
        '<span class="fd-sec__no">' + esc(c.no) + '</span>' +
        '<h2 class="fd-sec__title">' + esc(c.title) + '</h2>' +
        '<span class="fd-sec__meta">' + esc(c.en) + ' · ' + c.lessons.length + ' 节</span>' +
      '</div>' +
      '<div class="fd-lessons">' + items + '</div>' +
    '</section>';
  }).join('');

  Array.prototype.forEach.call(document.querySelectorAll('.fd-card'), function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      var el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    });
  });
})();
