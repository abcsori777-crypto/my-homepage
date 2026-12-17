-- 결 피부과의원 (가상 데모) — 진료 예약 요청 테이블
-- 정적 페이지(public/demo/derm/index.html)의 예약 폼이 publishable 키로 insert만 한다.
-- 방문자는 읽기·수정·삭제 불가. 병원 측 확인은 Supabase 대시보드(관리자)에서 한다.
-- Supabase SQL Editor에 그대로 붙여 넣어 실행.

create table if not exists public.appointments (
  id             bigint generated always as identity primary key,
  created_at     timestamptz not null default now(),
  name           text not null check (char_length(name) between 1 and 50),
  phone          text not null check (phone ~ '^[0-9+() -]{8,20}$'),
  concern        text check (char_length(concern) <= 30),
  preferred_date date not null,
  preferred_time text not null check (preferred_time in ('오전', '오후', '저녁')),
  first_visit    boolean not null,
  memo           text check (char_length(memo) <= 500),
  consent        boolean not null check (consent),
  status         text not null default 'new' check (status in ('new', 'confirmed', 'closed'))
);

comment on table public.appointments is '진료 예약 요청. 접수 데스크가 전화로 확정한다.';

-- 공개 역할의 기본 권한을 모두 회수한 뒤, 필요한 열에만 insert를 준다.
revoke all on public.appointments from anon, authenticated;
grant insert (name, phone, concern, preferred_date, preferred_time, first_visit, memo, consent)
  on public.appointments to anon;

alter table public.appointments enable row level security;

-- 오늘 이후 날짜 + 동의한 요청만 받는다. (current_date는 immutable이 아니라 CHECK 대신 정책에 둔다)
drop policy if exists "anon can request appointments" on public.appointments;
create policy "anon can request appointments"
  on public.appointments for insert
  to anon
  with check (consent and preferred_date >= current_date);

-- select 정책 없음: 방문자는 아무 행도 읽을 수 없다.

create index if not exists appointments_created_at_idx on public.appointments (created_at desc);
create index if not exists appointments_preferred_date_idx on public.appointments (preferred_date) where status = 'new';
