-- 링크나무 클릭 수 집계 설정
-- Supabase 대시보드의 SQL Editor에서 전체를 한 번 실행한다.

create table if not exists public.link_clicks (
  link_id text primary key,
  count bigint not null default 0
);

-- src/data/profile.ts의 링크 id와 같아야 한다. 링크를 추가하면 여기에도 추가한다.
insert into public.link_clicks (link_id)
values ('github'), ('linkedin'), ('email')
on conflict (link_id) do nothing;

-- 방문자는 읽기만 가능하다. 직접 추가, 수정, 삭제는 할 수 없다.
alter table public.link_clicks enable row level security;
revoke all on public.link_clicks from anon, authenticated;
grant select on public.link_clicks to anon, authenticated;

drop policy if exists "link_clicks_read" on public.link_clicks;
create policy "link_clicks_read" on public.link_clicks
  for select to anon, authenticated using (true);

-- 클릭 수는 이 함수로만 1씩 늘린다. 등록되지 않은 link_id는 null을 돌려준다.
create or replace function public.increment_click(p_link_id text)
returns bigint
language sql
security definer
set search_path = ''
as $$
  update public.link_clicks
     set count = count + 1
   where link_id = p_link_id
  returning count;
$$;

revoke all on function public.increment_click(text) from public;
grant execute on function public.increment_click(text) to anon, authenticated;
