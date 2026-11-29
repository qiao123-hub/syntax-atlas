/* SYNTAX · 认证配置
 * ============================================================
 * 想激活真实注册/登录/用户统计：把下面两个值换成你自己的 Supabase 项目凭证，
 * 并在 Supabase SQL Editor 执行一次 assets/sql/supabase-setup.sql。
 * 留空（保持 ''）时自动使用「本地演示模式」——功能完整，数据只存当前浏览器，
 * 方便先验收界面与流程，不需要任何后端配置。
 *
 * URL 示例：https://abcdefgh.supabase.co
 * ANON KEY：Supabase 后台 Settings → API → anon public 那一长串
 * ============================================================
 */
(function () {
  'use strict';
  window.AUTH_CONFIG = {
    url: '',       // 例：'https://abcdefgh.supabase.co'
    anonKey: '',   // 例：'eyJhbGciOiJIUzI1NiIsInR5cCI6...'
    // 站点管理员邮箱：只有这个邮箱登录后能看到后台的用户统计
    adminEmail: ''
  };
})();
