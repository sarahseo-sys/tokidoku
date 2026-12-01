-- 토끼도쿠 온라인 기록·랭킹 설정
-- Supabase 대시보드의 SQL Editor에 통째로 붙여 넣고 직접 실행(Run)하세요.

-- 1) 사용자 이름 표
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[가-힣A-Za-z0-9_]{2,10}$'),
  created_at timestamptz not null default now()
);

-- 2) 기록 표 (도전 단계 / 오늘의 퍼즐)
create table if not exists public.records (
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('stage', 'daily')),
  key text not null check (char_length(key) <= 10),
  seconds int not null check (seconds between 3 and 36000),
  stars int not null check (stars between 1 and 3),
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, key)
);

-- 3) 표를 만들자마자 RLS 켜기
alter table public.profiles enable row level security;
alter table public.records enable row level security;

-- 4) 규칙: 랭킹은 누구나 볼 수 있고, 내 기록은 나만 쓰고 고칠 수 있어요
drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles for select using (true);
drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own" on public.profiles for insert to authenticated with check (auth.uid() = id);

drop policy if exists "records read" on public.records;
create policy "records read" on public.records for select using (true);
drop policy if exists "records insert own" on public.records;
create policy "records insert own" on public.records for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "records update own" on public.records;
create policy "records update own" on public.records for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 5) 별 순위 (도전 단계 별 합계)
create or replace view public.star_rank with (security_invoker = true) as
  select p.username, sum(r.stars)::int as stars, count(*)::int as cleared
  from public.records r
  join public.profiles p on p.id = r.user_id
  where r.kind = 'stage'
  group by p.username;

grant select on public.star_rank to anon, authenticated;

-- 6) 새 프로젝트는 표 권한이 자동으로 열리지 않아서, 필요한 만큼만 열어요
grant usage on schema public to anon, authenticated;
grant select on public.profiles, public.records to anon, authenticated;
grant insert on public.profiles to authenticated;
grant insert, update on public.records to authenticated;
grant select on public.star_rank to anon, authenticated;
