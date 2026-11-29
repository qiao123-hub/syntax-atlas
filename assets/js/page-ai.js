/* AI 专项页 */
(function () {
  'use strict';
  var S = window.SYNTAX;
  var MODULES = window.AI_MODULES || [];

  /* 顶部索引 */
  var heroList = document.getElementById('aiHeroList');
  if (heroList) {
    heroList.innerHTML = MODULES.map(function (m) {
      return '<li><a href="#' + m.no + '">' + S.esc(m.title) + '</a><span>' + m.lessons.length + ' 节</span></li>';
    }).join('');
  }

  /* 模块 */
  var host = document.getElementById('modules');
  if (!host) return;

  host.innerHTML = MODULES.map(function (m) {
    var lessons = m.lessons.map(function (ls, i) {
      return '<details class="lesson"' + (i === 0 ? ' open' : '') + '>' +
        '<summary>' +
          '<span class="lesson__idx">' + m.no + '.' + (i + 1) + '</span>' +
          '<span class="lesson__title">' + S.esc(ls.title) + '</span>' +
          '<span class="lesson__meta">' + S.esc(ls.meta || '') + '</span>' +
          '<span class="lesson__plus" aria-hidden="true"></span>' +
        '</summary>' +
        '<div class="lesson__body">' +
          '<div class="lesson__cols">' +
            '<div class="lesson__block"><h5>本节要点</h5><ul class="lesson__points">' +
              (ls.points || []).map(function (p) { return '<li>' + S.esc(p) + '</li>'; }).join('') +
            '</ul></div>' +
            '<div class="lesson__block"><h5>讲师提醒</h5>' +
              (ls.pitfall ? '<div class="pitfall" style="margin-top:0"><b>常见坑</b>　' + S.esc(ls.pitfall) + '</div>' : '') +
              (ls.homework ? '<div class="homework"><b>作业</b>' + S.esc(ls.homework) + '</div>' : '') +
            '</div>' +
          '</div>' +
          (ls.code ? '<div class="lesson__code-wrap">' + S.codeBlock(ls.code) + '</div>' : '') +
          (ls.ref ? '<div class="lesson__foot"><a class="ref-link" href="' + ls.ref.url + '" target="_blank" rel="noopener">延伸阅读 ↗ ' + S.esc(ls.ref.label) + '</a></div>' : '') +
        '</div>' +
      '</details>';
    }).join('');

    return '<article class="module" id="' + m.no + '">' +
      '<div class="module__head">' +
        '<span class="module__no">' + m.no + '</span>' +
        '<div><h2>' + S.esc(m.title) + '<span style="font-family:var(--mono);font-size:10px;letter-spacing:.12em;color:var(--ink-4);margin-left:12px">' + S.esc(m.en) + '</span></h2>' +
        '<p>' + S.esc(m.goal) + '</p></div>' +
        '<span class="module__meta">' + S.esc(m.meta) + '</span>' +
      '</div>' +
      lessons +
    '</article>';
  }).join('');
})();
