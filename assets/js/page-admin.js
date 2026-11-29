/* SYNTAX · 后台统计页 */
(function () {
  'use strict';
  var A = window.AUTH;
  if (!A) return;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function fmtTime(ts) {
    try {
      var d = new Date(ts);
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
        String(d.getDate()).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' +
        String(d.getMinutes()).padStart(2, '0');
    } catch (e) { return '-'; }
  }

  $('adminMode').textContent = A.mode === 'demo' ? '（演示模式 · 数据仅存本机浏览器）' : '（云端数据）';
  $('logoutBtn').addEventListener('click', function () {
    A.signOut().then(function () { location.href = 'login.html'; });
  });

  function load() {
    if (!A.isLogged()) {
      $('adminDenied').hidden = false;
      $('deniedText').textContent = '你还没有登录，请先登录管理员账号。';
      return;
    }
    if (!A.isAdmin()) {
      $('adminDenied').hidden = false;
      $('deniedText').textContent = '当前账号不是管理员。管理员邮箱：' + (A.adminEmail || '首个注册用户');
      return;
    }

    $('adminBody').hidden = false;
    A.stats().then(function (s) {
      $('statTotal').textContent = s.total;
      $('statToday').textContent = s.today;
      $('statLogs').textContent = s.logs;

      if (s.mode === 'supabase' && s.error) {
        $('adminNote').innerHTML = '<b>统计接口未就绪</b><p>' + esc(s.error) +
          '。请在 Supabase SQL Editor 执行一次 <code>assets/sql/supabase-setup.sql</code> 以创建 site_stats 函数。</p>';
      } else if (s.mode === 'supabase') {
        $('adminNote').innerHTML = '<b>云端统计已连接</b><p>用户数量与今日新增来自 Supabase 数据库。</p>';
      } else {
        $('adminNote').innerHTML = '<b>演示模式说明</b><p>当前数据保存在本机浏览器，换设备或清除浏览器数据后会重新开始。填入 <code>auth-config.js</code> 的 Supabase 凭证并建表后即切换为真实云端统计。</p>';
      }

      var ul = $('userList');
      if (s.recent && s.recent.length) {
        ul.innerHTML = '<table class="admin-table"><thead><tr><th>邮箱</th><th>注册时间</th></tr></thead><tbody>' +
          s.recent.map(function (u) {
            return '<tr><td>' + esc(u.email) + '</td><td>' + fmtTime(u.createdAt) + '</td></tr>';
          }).join('') + '</tbody></table>';
      } else {
        ul.innerHTML = '<p class="admin-empty">' + (s.mode === 'demo' ? '还没有用户注册。' : '无用户明细（云端仅返回汇总数字）。') + '</p>';
      }

      var logs = A.recentLogs();
      $('logList').innerHTML = logs.length
        ? '<table class="admin-table"><thead><tr><th>动作</th><th>邮箱</th><th>时间</th></tr></thead><tbody>' +
          logs.map(function (l) {
            return '<tr><td>' + esc(l.action) + '</td><td>' + esc(l.email) + '</td><td>' + fmtTime(l.at) + '</td></tr>';
          }).join('') + '</tbody></table>'
        : '<p class="admin-empty">云端模式下访问日志由服务端记录，此处显示本机演示日志。</p>';
    });
  }

  $('refreshBtn').addEventListener('click', load);
  load();
})();
