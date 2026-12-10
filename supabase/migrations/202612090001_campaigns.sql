create table public.orders (
  id uuid primary key default gen_random_uuid(),
  access_token_hash text not null,
  brief jsonb not null,
  amount_cents integer not null check (amount_cents > 0),
  status text not null default 'pending' check (status in ('pending','queued','processing','complete','failed')),
  payment_qr_id text unique,
  payment_reference text,
  qr_image text,
  expires_at timestamptz,
  paid_at timestamptz,
  attempt integer not null default 1,
  dispatched_at timestamptz,
  stage text,
  copy jsonb,
  image_path text,
  created_at timestamptz not null default now()
);

create table public.payments (
  transaction_id text primary key,
  order_id uuid not null references public.orders,
  amount_cents integer not null,
  disposition text not null check (disposition in ('accepted','wrong_amount','additional')),
  paid_at timestamptz not null
);
create unique index one_accepted_payment_per_order on public.payments (order_id) where disposition = 'accepted';
create index pending_campaign_dispatch on public.orders (created_at) where status = 'queued' and dispatched_at is null;
alter table public.orders enable row level security;
alter table public.payments enable row level security;
revoke all on public.orders, public.payments from anon, authenticated;

insert into storage.buckets (id, name, public)
values ('campaigns', 'campaigns', false) on conflict (id) do nothing;

create function public.confirm_campaign_payment(
  order_uuid uuid, qr_id text, reference_number text, transaction_key text,
  paid_cents integer, payment_date timestamptz
) returns text language plpgsql set search_path = '' as $$
declare
  campaign public.orders%rowtype;
  result text;
begin
  select * into campaign from public.orders where id = order_uuid for update;
  if not found then return 'unknown_order'; end if;
  if campaign.payment_qr_id is null then return 'qr_pending'; end if;
  if campaign.payment_qr_id is distinct from qr_id or
     campaign.payment_reference is distinct from reference_number then return 'wrong_reference'; end if;
  result := case when paid_cents <> campaign.amount_cents then 'wrong_amount'
                 when campaign.paid_at is not null then 'additional'
                 else 'accepted' end;
  insert into public.payments values (transaction_key, order_uuid, paid_cents, result, payment_date)
    on conflict (transaction_id) do nothing;
  if not found then return 'duplicate'; end if;
  if result = 'accepted' then
    update public.orders set paid_at = payment_date, status = 'queued', qr_image = null where id = order_uuid;
  end if;
  return result;
end;
$$;
revoke all on function public.confirm_campaign_payment(uuid,text,text,text,integer,timestamptz) from public, anon, authenticated;
grant execute on function public.confirm_campaign_payment(uuid,text,text,text,integer,timestamptz) to service_role;
