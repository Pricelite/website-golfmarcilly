-- Apply the two owner edits saved in the 2027 agenda browser backup.
-- Preserve any later changes made through the administration interface.
begin;

do $update_agenda$
begin
  if exists (
    select 1 from public.association_events
    where id = 'agenda-2027-source-12'
      and start_date = date '2027-04-11'
      and title = 'Créneau à définir'
      and status = 'unconfirmed'
      and category = 'open_slot'
  ) then
    update public.association_events
    set title = 'Coupe CITYA OPTION', status = 'provisional'
    where id = 'agenda-2027-source-12';
  elsif not exists (
    select 1 from public.association_events
    where id = 'agenda-2027-source-12'
      and start_date = date '2027-04-11'
      and title = 'Coupe CITYA OPTION'
      and status = 'provisional'
      and category = 'open_slot'
  ) then
    raise exception 'Unexpected agenda state for source-12';
  end if;

  if exists (
    select 1 from public.association_events
    where id = 'agenda-2027-source-31'
      and start_date = date '2027-06-06'
      and title = 'Coupe TLM'
      and status = 'provisional'
      and category = 'competition'
  ) then
    update public.association_events
    set category = 'open_slot'
    where id = 'agenda-2027-source-31';
  elsif not exists (
    select 1 from public.association_events
    where id = 'agenda-2027-source-31'
      and start_date = date '2027-06-06'
      and title = 'Coupe TLM'
      and status = 'provisional'
      and category = 'open_slot'
  ) then
    raise exception 'Unexpected agenda state for source-31';
  end if;
end $update_agenda$;

commit;
