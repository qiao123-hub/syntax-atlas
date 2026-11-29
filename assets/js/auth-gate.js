/* SYNTAX · 登录墙与头部账号入口
 * 规则：L1（第 0 阶段）免费；L2-L5 章节与 AI 助教需登录。
 * 章节锁定由 page-language.js 的 fillLecture 调用 lockWall 完成；
 * 本文件只负责暴露 lockWall、头部入口、大纲标记与 AI 助教锁定。
 */
(function () {
  'use strict';
  var A = window.AUTH;
  var S = window.SYNTAX;
  if (!A) return;
  S = S || {};

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function loginHref() {
    return 'login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search);
  }
  function lockWall(kind) {
    var title = kind === 'ai' ? 'AI 助教需要登录' : '这一章需要登录后才能阅读';
    var desc = kind === 'ai'
      ? '登录后 AI 助教会结合你正在看的章节答疑，回答更贴近当前内容。'
      : 'L1 零基础十章对所有访客免费开放。L2–L5 进阶内容登录即可阅读全文。';
    return '<div class="lock-wall">' +
      '<div class="lock-wall__icon">[ 锁 ]</div>' +
      '<h4>' + title + '</h4>' +
      '<p>' + desc + '</p>' +
      '<a class="btn" href="' + loginHref() + '">登录 / 注册后解锁 <span class="arw">→</span></a>' +
      '</div>';
  }
  S.lockWall = lockWall;
  window.SYNTAX = S;

  /* ---------- 顶部账号入口 ---------- */
  function injectHead() {
    var tools = document.querySelector('.head-tools');
    if (!tools || document.querySelector('.au-head-user')) return;
    var u = A.currentUser();
    var box = document.createElement('div');
    box.className = 'au-head-user';
    if (u) {
      var initial = esc((u.email || 'U').slice(0, 1).toUpperCase());
      box.innerHTML = '<span class="au-avatar">' + initial + '</span>' +
        '<a class="au-mail" href="' + (A.isAdmin() ? 'admin.html' : '#') + '" title="' + esc(u.email) + '">' + esc(u.email) + '</a>' +
        (A.isAdmin() ? '<a href="admin.html" title="后台">后台</a>' : '') +
        '<button type="button" id="auLogout" title="退出登录">退出</button>';
      tools.insertBefore(box, tools.firstChild);
      var lb = document.getElementById('auLogout');
      if (lb) lb.addEventListener('click', function () { A.signOut().then(function () { location.reload(); }); });
    } else {
      box.innerHTML = '<a href="' + loginHref() + '">登录 / 注册</a>';
      tools.insertBefore(box, tools.firstChild);
    }
  }

  /* ---------- 大纲：给 L2+ 章节加锁标记 ---------- */
  function markLockedLessons() {
    if (A.isLogged()) return;
    Array.prototype.forEach.call(document.querySelectorAll('.stage'), function (st, si) {
      if (si === 0) return;
      Array.prototype.forEach.call(st.querySelectorAll('details.lesson'), function (d) {
        d.classList.add('lesson--locked');
        var sum = d.querySelector('summary');
        if (sum && !sum.querySelector('.lesson__lock')) {
          var tag = document.createElement('span');
          tag.className = 'lesson__lock';
          tag.textContent = '需登录';
          var plus = sum.querySelector('.lesson__plus');
          if (plus) sum.insertBefore(tag, plus); else sum.appendChild(tag);
        }
      });
    });
  }

  /* ---------- AI 助教锁定 ---------- */
  function guardAI() {
    if (A.isLogged()) return;
    var panel = document.querySelector('.ai-panel');
    if (!panel) return;
    var body = panel.querySelector('.ai-body') || panel;
    body.innerHTML = lockWall('ai');
    body.classList.add('ai-body--locked');
  }

  function init() {
    injectHead();
    markLockedLessons();
    guardAI();
    A.pageView();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
