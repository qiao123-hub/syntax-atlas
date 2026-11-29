/* SYNTAX · 登录/注册页 */
(function () {
  'use strict';
  var A = window.AUTH;
  if (!A) return;

  var modeNote = document.getElementById('authModeNote');
  if (modeNote) {
    modeNote.innerHTML = A.mode === 'demo'
      ? '<b>演示模式</b>数据保存在当前浏览器，可直接体验完整流程。配置 Supabase 后即切换为真实账号。'
      : '<b>已连接账号服务</b>你的账号与学习数据保存在云端。';
  }

  // 已登录则直接给出去向
  if (A.isLogged()) {
    var back = new URLSearchParams(location.search).get('next');
    if (back) location.replace(decodeURIComponent(back));
  }

  function $(id) { return document.getElementById(id); }
  function msg(el, text, ok) {
    el.textContent = text || '';
    el.className = 'auth-msg' + (text ? (ok ? ' is-ok' : ' is-err') : '');
  }
  function busy(btn, on, text) {
    btn.disabled = on;
    btn.textContent = on ? (text || '处理中…') : (btn.dataset.label || '提交');
  }

  // 标签切换
  Array.prototype.forEach.call(document.querySelectorAll('.auth-tab'), function (tab) {
    if (tab.dataset.label === undefined) tab.dataset.label = tab.textContent;
    tab.addEventListener('click', function () {
      Array.prototype.forEach.call(document.querySelectorAll('.auth-tab'), function (t) { t.classList.remove('is-active'); });
      tab.classList.add('is-active');
      var reg = tab.dataset.tab === 'register';
      $('loginForm').hidden = reg;
      $('regForm').hidden = !reg;
      msg($('loginMsg'), ''); msg($('regMsg'), '');
    });
  });
  ['loginBtn', 'regBtn'].forEach(function (id) {
    var b = $(id); if (b) b.dataset.label = b.textContent;
  });

  function goNext() {
    var next = new URLSearchParams(location.search).get('next');
    location.replace(next ? decodeURIComponent(next) : 'index.html');
  }

  $('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = $('loginBtn'), m = $('loginMsg');
    msg(m, ''); busy(btn, true, '登录中…');
    A.signIn($('loginEmail').value, $('loginPass').value).then(function () {
      msg(m, '登录成功，正在跳转…', true);
      goNext();
    }).catch(function (err) {
      msg(m, err.message || '登录失败'); busy(btn, false);
    });
  });

  $('regForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = $('regBtn'), m = $('regMsg');
    var p1 = $('regPass').value, p2 = $('regPass2').value;
    if (p1 !== p2) { msg(m, '两次输入的密码不一致'); return; }
    msg(m, ''); busy(btn, true, '创建中…');
    A.signUp($('regEmail').value, p1).then(function (r) {
      if (r && r.needConfirm) {
        msg(m, '账号已创建，请到邮箱确认后再登录。', true);
        busy(btn, false);
        return;
      }
      msg(m, '注册成功，正在跳转…', true);
      goNext();
    }).catch(function (err) {
      msg(m, err.message || '注册失败'); busy(btn, false);
    });
  });
})();
