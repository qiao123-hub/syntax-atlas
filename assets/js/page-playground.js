/* 练习场：填充语言列表与提示 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var sel = document.getElementById('pgLang');
    var hint = document.getElementById('pgHint');
    if (!sel) return;

    var LANGS = window.LANGS || [];
    var map = (window.SYNTAX_COMPILE && window.SYNTAX_COMPILE.map) || {};
    var runnable = [];
    var offline = [];

    LANGS.forEach(function (l) {
      var m = map[l.id];
      if (m && m.p !== 'none') runnable.push(l);
      else offline.push(l);
    });

    function opt(l) {
      return '<option value="' + l.id + '">' + l.name + (l.cn ? ' · ' + l.cn : '') + '</option>';
    }

    sel.innerHTML =
      '<optgroup label="可在本站运行（' + runnable.length + '）">' + runnable.map(opt).join('') + '</optgroup>' +
      (offline.length ? '<optgroup label="需官方环境（' + offline.length + '）">' + offline.map(opt).join('') + '</optgroup>' : '');

    function updateHint() {
      var id = sel.value;
      var m = map[id];
      var l = LANGS.filter(function (x) { return x.id === id; })[0];
      if (!hint) return;
      if (!m) { hint.textContent = ''; return; }
      if (m.p === 'local') hint.textContent = '浏览器内执行';
      else if (m.p === 'wb') hint.textContent = 'Wandbox · ' + m.c;
      else if (m.p === 'j0') hint.textContent = 'Judge0 · ' + (m.note || '远程运行');
      else if (m.p === 'solc') hint.textContent = 'solc 0.8.28 · 浏览器内编译';
      else hint.textContent = '需官方环境';
      if (l && l.version) hint.textContent += ' · ' + l.version;
    }

    try { sel.value = localStorage.getItem('syntax.pg.last') || 'javascript'; } catch (e) { sel.value = 'javascript'; }
    if (!sel.value) sel.value = 'javascript';
    sel.addEventListener('change', function () {
      try { localStorage.setItem('syntax.pg.last', sel.value); } catch (e) {}
    });
    updateHint();
  });
})();
