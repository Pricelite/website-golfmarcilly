begin;

-- Counts accepted website requests, including requests held in the mail fallback queue.
-- No contact details are stored in clear text. The fingerprint prevents repeat counting.
create table public.restaurant_request_statistics (
  fingerprint text primary key check (fingerprint ~ '^[0-9a-f]{64}$'),
  submitted_day date not null default (timezone('Europe/Paris', now())::date),
  party_size integer not null check (party_size between 1 and 30)
);
create index restaurant_request_statistics_day_idx on public.restaurant_request_statistics (submitted_day);

alter table public.restaurant_request_statistics enable row level security;
revoke all on public.restaurant_request_statistics from public, anon, authenticated;
grant select, insert on public.restaurant_request_statistics to service_role;

create function public.restaurant_request_statistics_report(start_day date, end_day date)
returns jsonb language plpgsql security definer set search_path = public as $$
declare result jsonb;
begin
  if start_day is null or end_day is null or end_day < start_day or end_day - start_day > 365 then
    raise exception 'Invalid date range';
  end if;
  with bounds as (
    select start_day as a, end_day as b, start_day - (end_day - start_day + 1) as prior_a, start_day - 1 as prior_b
  )
  select jsonb_build_object(
    'current', jsonb_build_object(
      'requests', count(*) filter (where s.submitted_day between b.a and b.b),
      'people', coalesce(sum(s.party_size) filter (where s.submitted_day between b.a and b.b), 0)
    ),
    'previous', jsonb_build_object(
      'requests', count(*) filter (where s.submitted_day between b.prior_a and b.prior_b),
      'people', coalesce(sum(s.party_size) filter (where s.submitted_day between b.prior_a and b.prior_b), 0)
    ),
    'since', (select min(submitted_day) from public.restaurant_request_statistics)
  ) into result
  from bounds b left join public.restaurant_request_statistics s
    on s.submitted_day between b.prior_a and b.b;
  return result;
end $$;
revoke all on function public.restaurant_request_statistics_report(date, date) from public, anon, authenticated;
grant execute on function public.restaurant_request_statistics_report(date, date) to service_role;

notify pgrst, 'reload schema';
commit;
