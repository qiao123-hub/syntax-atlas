/* SYNTAX · 统一认证层
 * 双通道：配置了 Supabase 就走真实后端；没配置就用 localStorage 演示模式。
 * 对外统一 API，页面层不关心底层是哪种。
 */
(function () {
  'use strict';

  var CFG = window.AUTH_CONFIG || { url: '', anonKey: '', adminEmail: '' };
  var REAL = !!(CFG.url && CFG.anonKey);

  var USER_KEY = 'syntax.auth.user.v1';       // 当前登录会话
  var DEMO_KEY = 'syntax.auth.demo.v1';       // 演示模式用户库
  var LOG_KEY = 'syntax.auth.log.v1';         // 访问/登录日志（演示）

  function esc(s) { return String(s == null ? '' : s); }

  /* ---------- 会话 ---------- */
  function currentUser() {
    try {
      var raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function setUser(u) {
    try { u ? localStorage.setItem(USER_KEY, JSON.stringify(u)) : localStorage.removeItem(USER_KEY); } catch (e) {}
    emit();
  }
  function isLogged() { return !!currentUser(); }
  function isAdmin() {
    var u = currentUser();
    if (!u) return false;
    if (CFG.adminEmail) return String(u.email).toLowerCase() === String(CFG.adminEmail).toLowerCase();
    // 演示模式 / 未指定管理员：首个注册用户即管理员
    return !!u.isAdmin;
  }

  var listeners = [];
  function onChange(cb) { if (typeof cb === 'function') listeners.push(cb); }
  function emit() { listeners.forEach(function (f) { try { f(currentUser()); } catch (e) {} }); }

  /* ---------- 演示模式用户库 ---------- */
  function demoUsers() {
    try { return JSON.parse(localStorage.getItem(DEMO_KEY) || '[]'); } catch (e) { return []; }
  }
  function saveDemoUsers(list) {
    try { localStorage.setItem(DEMO_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function hashPass(p) {
    var h = 0, s = String(p);
    for (var i = 0; i < s.length; i++) { h = ((h << 5) - h + s.charCodeAt(i)) | 0; }
    return 'd' + Math.abs(h).toString(16);
  }

  /* ---------- Supabase REST ---------- */
  function sbHeaders(extra) {
    var h = { 'apikey': CFG.anonKey, 'Content-Type': 'application/json' };
    if (extra) Object.keys(extra).forEach(function (k) { h[k] = extra[k]; });
    return h;
  }
  function sbFetch(path, opts) {
    opts = opts || {};
    var url = CFG.url.replace(/\/$/, '') + path;
    return fetch(url, {
      method: opts.method || 'GET',
      headers: sbHeaders(opts.headers),
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (r) {
      return r.text().then(function (txt) {
        var data = null;
        try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
        if (!r.ok) {
          var msg = (data && (data.msg || data.message || data.error_description)) || ('请求失败(' + r.status + ')');
          throw new Error(msg);
        }
        return data;
      });
    });
  }

  /* ---------- 对外 API ---------- */

  // 注册：返回 Promise<user>
  function signUp(email, password) {
    email = String(email || '').trim().toLowerCase();
    password = String(password || '');
    if (!/^\S+@\S+\.\S+$/.test(email)) return Promise.reject(new Error('请输入有效的邮箱地址'));
    if (password.length < 6) return Promise.reject(new Error('密码至少 6 位'));

    if (REAL) {
      return sbFetch('/auth/v1/signup', {
        method: 'POST',
        body: { email: email, password: password }
      }).then(function (data) {
        var u = data && (data.user || data);
        if (data && data.access_token) {
          setUser({ id: u.id || email, email: u.email || email, token: data.access_token, provider: 'supabase' });
        }
        return { email: email, needConfirm: !(data && data.access_token) };
      });
    }

    // 演示模式
    var users = demoUsers();
    if (users.some(function (u) { return u.email === email; })) return Promise.reject(new Error('该邮箱已注册'));
    var u = { id: 'demo-' + Date.now(), email: email, pass: hashPass(password), createdAt: Date.now(), isAdmin: users.length === 0 };
    users.push(u); saveDemoUsers(users);
    log('注册', email);
    setUser({ id: u.id, email: email, isAdmin: u.isAdmin, provider: 'demo' });
    return Promise.resolve({ email: email, needConfirm: false });
  }

  // 登录：返回 Promise<user>
  function signIn(email, password) {
    email = String(email || '').trim().toLowerCase();
    password = String(password || '');
    if (!email || !password) return Promise.reject(new Error('请填写邮箱和密码'));

    if (REAL) {
      return sbFetch('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: { email: email, password: password }
      }).then(function (data) {
        var u = (data && data.user) || {};
        setUser({ id: u.id || email, email: u.email || email, token: data.access_token, provider: 'supabase' });
        log('登录', email);
        return currentUser();
      });
    }

    var users = demoUsers();
    var found = users.filter(function (u) { return u.email === email; })[0];
    if (!found) return Promise.reject(new Error('该邮箱尚未注册'));
    if (found.pass !== hashPass(password)) return Promise.reject(new Error('密码不正确'));
    log('登录', email);
    setUser({ id: found.id, email: email, isAdmin: !!found.isAdmin, provider: 'demo' });
    return Promise.resolve(currentUser());
  }

  function signOut() {
    var u = currentUser();
    if (REAL && u && u.token) {
      return sbFetch('/auth/v1/logout', { method: 'POST' }).catch(function () {}).then(function () {
        setUser(null); return true;
      });
    }
    setUser(null);
    return Promise.resolve(true);
  }

  // 统计：返回 Promise<{total, today, logs, mode}>
  function stats() {
    if (REAL) {
      return sbFetch('/rest/v1/rpc/site_stats', { method: 'POST', body: {} })
        .then(function (r) {
          var v = Array.isArray(r) ? (r[0] || {}) : (r || {});
          return {
            total: Number(v.total || 0),
            today: Number(v.today || 0),
            logs: demoLogs().length,
            recent: [],
            mode: 'supabase'
          };
        })
        .catch(function (e) {
          return { total: 0, today: 0, logs: 0, recent: [], mode: 'supabase', error: e.message };
        });
    }
    var users = demoUsers();
    var today = new Date(); today.setHours(0, 0, 0, 0);
    return Promise.resolve({
      total: users.length,
      today: users.filter(function (u) { return u.createdAt >= today.getTime(); }).length,
      logs: demoLogs().length,
      recent: users.slice().sort(function (a, b) { return b.createdAt - a.createdAt; }).slice(0, 20).map(function (u) {
        return { email: u.email, createdAt: u.createdAt };
      }),
      mode: 'demo'
    });
  }

  /* ---------- 日志 ---------- */
  function log(action, email) {
    if (REAL) return; // 真实模式统计交给后端
    try {
      var logs = demoLogs();
      logs.push({ action: action, email: email || (currentUser() || {}).email || '-', at: Date.now() });
      localStorage.setItem(LOG_KEY, JSON.stringify(logs.slice(-200)));
    } catch (e) {}
  }
  function demoLogs() {
    try { return JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); } catch (e) { return []; }
  }
  function recentLogs() { return demoLogs().slice(-30).reverse(); }
  function pageView() { log('访问', ''); }

  window.AUTH = {
    mode: REAL ? 'supabase' : 'demo',
    configured: REAL,
    currentUser: currentUser,
    isLogged: isLogged,
    isAdmin: isAdmin,
    onChange: onChange,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    stats: stats,
    recentLogs: recentLogs,
    pageView: pageView,
    log: log,
    adminEmail: CFG.adminEmail || ''
  };
})();
