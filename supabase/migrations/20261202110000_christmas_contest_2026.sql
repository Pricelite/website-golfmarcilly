begin;

create table public.christmas_contest_2026_entries (
  id uuid primary key,
  played_at timestamptz not null default now(),
  played_day date not null default (timezone('Europe/Paris', now())::date),
  first_name text not null check (char_length(first_name) between 1 and 120),
  last_name text not null check (char_length(last_name) between 1 and 120),
  phone text not null check (char_length(phone) between 1 and 30),
  email text not null check (email = lower(btrim(email)) and char_length(email) between 3 and 160),
  participant_kind text not null check (participant_kind in ('adult', 'teen', 'guardian')),
  prize_slot integer unique,
  confirmation_sent_at timestamptz,
  unique (played_day, email)
);

create table public.christmas_contest_2026_prizes (
  slot integer primary key check (slot between 1 and 29),
  prize_type text not null check (prize_type in ('balls', 'initiation', 'green_fee', 'meal', 'discovery', 'pitch_repairer')),
  label text not null,
  available_at timestamptz not null,
  awarded_to uuid unique references public.christmas_contest_2026_entries(id)
);

alter table public.christmas_contest_2026_entries
  add constraint christmas_contest_2026_entry_prize_fk foreign key (prize_slot)
  references public.christmas_contest_2026_prizes(slot);

insert into public.christmas_contest_2026_prizes (slot, prize_type, label, available_at)
select ordinal, prize_type,
  case prize_type
    when 'balls' then 'Un seau de balles'
    when 'initiation' then 'Une initiation pour deux personnes'
    when 'green_fee' then 'Un green fee 18 trous'
    when 'meal' then 'Un bon repas à La Bergerie de 30 €'
    when 'discovery' then 'Un parcours découverte'
    else 'Un relève-pitch'
  end,
  make_timestamptz(2026, 12, 1 + ordinal + case when ordinal >= 15 then 1 else 0 end,
    9 + floor(random() * 12)::integer, floor(random() * 60)::integer, 0, 'Europe/Paris')
from (select prize_type, row_number() over (order by random())::integer as ordinal
  from unnest(array[
  'balls', 'discovery', 'pitch_repairer', 'balls', 'discovery',
  'green_fee', 'balls', 'discovery', 'pitch_repairer', 'balls',
  'discovery', 'initiation', 'balls', 'discovery', 'pitch_repairer',
  'balls', 'discovery', 'green_fee', 'balls', 'discovery',
  'pitch_repairer', 'balls', 'discovery', 'meal', 'balls',
  'discovery', 'pitch_repairer', 'balls', 'discovery'
]::text[]) as prizes(prize_type)) shuffled;

create or replace function public.play_christmas_contest_2026(
  p_id uuid, p_first_name text, p_last_name text, p_phone text,
  p_email text, p_participant_kind text
) returns table(outcome text, prize_label text, is_new boolean, confirmation_sent boolean)
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_now timestamptz := clock_timestamp();
  v_day date := timezone('Europe/Paris', v_now)::date;
  v_entry public.christmas_contest_2026_entries%rowtype;
  v_slot integer;
  v_label text;
begin
  if v_day < date '2026-12-01' or v_day > date '2026-12-31' then
    return query select 'closed'::text, null::text, false, false;
    return;
  end if;
  if p_id is null or p_email is null or p_email <> lower(btrim(p_email))
    or char_length(p_email) not between 3 and 160
    or p_first_name is null or char_length(p_first_name) not between 1 and 120
    or p_last_name is null or char_length(p_last_name) not between 1 and 120
    or p_phone is null or char_length(p_phone) not between 1 and 30
    or p_participant_kind not in ('adult', 'teen', 'guardian') then
    raise exception 'Invalid contest entry';
  end if;

  perform pg_advisory_xact_lock(hashtext('christmas_contest_2026'));
  select * into v_entry from public.christmas_contest_2026_entries where id = p_id;
  if found then
    if v_entry.email <> p_email then raise exception 'Invalid contest entry'; end if;
    select label into v_label from public.christmas_contest_2026_prizes where slot = v_entry.prize_slot;
    return query select case when v_label is null then 'lost' else 'won' end::text, v_label, false, v_entry.confirmation_sent_at is not null;
    return;
  end if;

  if exists (select 1 from public.christmas_contest_2026_entries where played_day = v_day and email = p_email) then
    return query select 'already_played'::text, null::text, false, false;
    return;
  end if;

  insert into public.christmas_contest_2026_entries
    (id, played_at, played_day, first_name, last_name, phone, email, participant_kind)
  values (p_id, v_now, v_day, p_first_name, p_last_name, p_phone, p_email, p_participant_kind);

  select slot, label into v_slot, v_label
  from public.christmas_contest_2026_prizes
  where available_at <= v_now and awarded_to is null
  order by available_at, slot limit 1 for update;

  if v_slot is not null then
    update public.christmas_contest_2026_prizes set awarded_to = p_id where slot = v_slot;
    update public.christmas_contest_2026_entries set prize_slot = v_slot where id = p_id;
  end if;
  return query select case when v_slot is null then 'lost' else 'won' end::text, v_label, true, false;
end $$;

alter table public.christmas_contest_2026_entries enable row level security;
alter table public.christmas_contest_2026_prizes enable row level security;
revoke all on public.christmas_contest_2026_entries, public.christmas_contest_2026_prizes from public, anon, authenticated;
grant select, insert, update on public.christmas_contest_2026_entries, public.christmas_contest_2026_prizes to service_role;
revoke all on function public.play_christmas_contest_2026(uuid, text, text, text, text, text) from public, anon, authenticated;
grant execute on function public.play_christmas_contest_2026(uuid, text, text, text, text, text) to service_role;

notify pgrst, 'reload schema';
commit;
