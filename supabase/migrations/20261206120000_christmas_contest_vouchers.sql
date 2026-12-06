begin;

alter table public.christmas_contest_2026_entries
  add column voucher_code text,
  add column voucher_sent_at timestamptz,
  add column redeemed_at timestamptz;

-- Existing winners keep their award and receive one code each. Their earlier
-- confirmation emails did not contain a voucher, so voucher_sent_at stays null.
update public.christmas_contest_2026_entries
set voucher_code = upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12))
where prize_slot is not null;

alter table public.christmas_contest_2026_entries
  add constraint christmas_contest_2026_voucher_state_check check (
    (prize_slot is null and voucher_code is null and voucher_sent_at is null and redeemed_at is null)
    or (prize_slot is not null and voucher_code ~ '^[0-9A-F]{12}$')
  );

create unique index christmas_contest_2026_voucher_code_key
  on public.christmas_contest_2026_entries (voucher_code);

create function public.assign_christmas_contest_2026_voucher()
returns trigger language plpgsql set search_path = public, pg_temp as $$
begin
  if old.voucher_code is not null and new.voucher_code is distinct from old.voucher_code then
    raise exception 'Voucher code cannot be changed';
  end if;
  if new.prize_slot is not null and new.voucher_code is null then
    new.voucher_code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 12));
  end if;
  return new;
end $$;

create trigger assign_christmas_contest_2026_voucher_before_update
  before update of prize_slot, voucher_code on public.christmas_contest_2026_entries
  for each row execute function public.assign_christmas_contest_2026_voucher();

revoke all on function public.assign_christmas_contest_2026_voucher() from public, anon, authenticated;

commit;
