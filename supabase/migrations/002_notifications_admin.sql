alter table public.enquiries
 add column if not exists admin_email_status text not null default 'not_attempted',
 add column if not exists customer_email_status text not null default 'not_attempted',
 add column if not exists notification_attempted_at timestamptz,
 add column if not exists quoted_amount numeric(14,2) check (quoted_amount >= 0),
 add column if not exists quote_currency text check (quote_currency in ('AUD','INR','USD')),
 add column if not exists follow_up_date date,
 add column if not exists admin_notes text;
create index if not exists enquiries_notification_time_idx on public.enquiries(notification_attempted_at) where notification_attempted_at is not null;
create or replace function public.claim_enquiry_notification(p_id uuid,p_admin boolean,p_customer boolean)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare recipient text;
begin
 if not (p_admin or p_customer) then return false; end if;
 perform pg_catalog.pg_advisory_xact_lock(41832871);
 select lower(email) into recipient from public.enquiries where id=p_id and notification_attempted_at is null for update;
 if not found then return false; end if;
 if (select count(*) from public.enquiries where notification_attempted_at > now()-interval '1 hour') >= 30
 or (select count(*) from public.enquiries where notification_attempted_at > now()-interval '1 hour' and lower(email)=recipient) >= 3 then
 update public.enquiries set admin_email_status=case when p_admin then 'rate_limited' else admin_email_status end, customer_email_status=case when p_customer then 'rate_limited' else customer_email_status end where id=p_id;
 return false;
 end if;
 update public.enquiries set notification_attempted_at=now(), admin_email_status=case when p_admin then 'pending' else admin_email_status end, customer_email_status=case when p_customer then 'pending' else customer_email_status end where id=p_id;
 return true;
end; $$;
revoke all on function public.claim_enquiry_notification(uuid,boolean,boolean) from public,anon,authenticated;
grant execute on function public.claim_enquiry_notification(uuid,boolean,boolean) to service_role;
notify pgrst,'reload schema';