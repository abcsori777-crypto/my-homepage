-- 정담 법률사무소 데모: 상담 신청 저장 테이블
-- Supabase 대시보드 > SQL Editor에 붙여넣어 한 번 실행한다.
-- 방문자(anon)는 신청서를 "넣기"만 할 수 있고, 아무것도 읽거나 고칠 수 없다.
-- 신청 내역은 대시보드 Table Editor에서 관리자만 본다.

create table if not exists public.consultations (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name       text not null check (char_length(name) between 1 and 50),
  phone      text not null check (phone ~ '^[0-9+() -]{8,20}$'),
  field      text check (field is null or char_length(field) <= 30),
  message    text not null check (char_length(message) between 5 and 2000),
  consent    boolean not null check (consent),            -- 개인정보 수집·이용 동의 없이는 저장 불가
  status     text not null default 'new' check (status in ('new', 'contacted', 'closed'))
);

-- 노출 스키마(public)이므로 RLS 필수
alter table public.consultations enable row level security;

-- 기본 권한을 모두 회수하고, 방문자에게는 입력 칸 5개에 대한 INSERT만 허용
-- (id, created_at, status는 방문자가 지정할 수 없다)
revoke all on table public.consultations from anon, authenticated;
grant insert (name, phone, field, message, consent) on table public.consultations to anon;

drop policy if exists "anon can submit consultations" on public.consultations;
create policy "anon can submit consultations"
  on public.consultations
  for insert
  to anon
  with check (consent);

-- SELECT 정책이 없으므로 anon은 어떤 행도 읽을 수 없다.
-- 프론트는 Prefer: return=minimal로 보내서 결과를 돌려받지 않는다.

-- 관리자 목록은 최신순으로 본다
create index if not exists consultations_created_at_idx on public.consultations (created_at desc);
