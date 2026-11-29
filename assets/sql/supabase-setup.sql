-- SYNTAX 站点用户系统 · Supabase 建表脚本
-- 用法：Supabase 后台左侧 SQL Editor → New query → 粘贴全文 → Run
-- 只需执行一次。执行后把 Project URL 与 anon public key 填入 assets/js/auth-config.js。

-- 1. 用户资料表：每个注册用户一行
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

-- 2. 开启行级安全：外部访客不能直接读用户明细
alter table public.profiles enable row level security;

-- 3. 新用户注册后自动写入 profiles（触发器）
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 4. 统计函数：只返回数字，不暴露邮箱，供后台调用
--    返回 [{total, today}]
create or replace function public.site_stats()
returns table(total bigint, today bigint)
language sql
security definer set search_path = public
as $$
  select
    (select count(*) from public.profiles),
    (select count(*) from public.profiles where created_at >= current_date);
$$;

-- 5. 授权：允许匿名与登录用户调用统计函数（拿不到明细，只拿到数字）
grant execute on function public.site_stats() to anon, authenticated;
grant usage on schema public to anon, authenticated;

-- 6. 邮箱确认：若希望注册后免确认直接登录，可在
--    Authentication → Providers → Email → 关闭 "Confirm email"
--    （本站前端已兼容两种：需要确认时会提示去邮箱确认）
