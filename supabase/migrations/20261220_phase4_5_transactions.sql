create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

alter table public.profiles add column if not exists email text;

create policy "Admins can read profiles" on public.profiles
  for select to authenticated
  using (public.is_admin());

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.email
  )
  on conflict (id) do update
    set full_name = excluded.full_name,
        email = excluded.email;
  return new;
end;
$$;

create table if not exists public.wishlist (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  primary key (user_id, product_id)
);

create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  quantity integer not null check (quantity > 0),
  unique (user_id, product_id)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'placed'
    check (status in ('placed','processing','shipped','delivered','cancelled')),
  total numeric(12,2) not null check (total >= 0),
  shipping_name text not null,
  shipping_phone text not null,
  shipping_address text not null,
  payment_method text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  unit_price numeric(12,2) not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0)
);

create index if not exists cart_items_user_idx on public.cart_items(user_id);
create index if not exists wishlist_user_idx on public.wishlist(user_id);
create index if not exists orders_user_idx on public.orders(user_id);
create index if not exists orders_created_idx on public.orders(created_at desc);
create index if not exists order_items_order_idx on public.order_items(order_id);

alter table public.wishlist enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "Users manage own wishlist" on public.wishlist
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own cart" on public.cart_items
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users read own orders" on public.orders
  for select to authenticated
  using (auth.uid() = user_id or public.is_admin());

create policy "Users read own order items" on public.order_items
  for select to authenticated
  using (
    exists (
      select 1 from public.orders o
      where o.id = order_id
        and (o.user_id = auth.uid() or public.is_admin())
    )
  );

create policy "Admins manage products" on public.products
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins manage categories" on public.categories
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins manage orders" on public.orders
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create or replace function public.place_order(
  p_name text,
  p_phone text,
  p_address text,
  p_payment text
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_order_id uuid;
  v_subtotal numeric(12,2) := 0;
  v_delivery numeric(12,2);
  v_cart public.cart_items%rowtype;
  v_product public.products%rowtype;
begin
  if v_user is null then raise exception 'Authentication required'; end if;
  if btrim(p_name) = '' or btrim(p_phone) = '' or btrim(p_address) = '' then
    raise exception 'Shipping information is incomplete';
  end if;

  for v_cart in
    select ci.* from public.cart_items ci
    where ci.user_id = v_user
    for update
  loop
    select * into v_product
    from public.products
    where id = v_cart.product_id
      and is_active = true
    for update;

    if not found then raise exception 'One or more products are unavailable'; end if;
    if v_product.stock < v_cart.quantity then
      raise exception 'Insufficient stock for %', v_product.name;
    end if;

    v_subtotal := v_subtotal + (v_product.price * v_cart.quantity);
  end loop;

  if v_subtotal = 0 then raise exception 'Your cart is empty'; end if;
  v_delivery := case when v_subtotal >= 499 then 0 else 40 end;

  insert into public.orders (
    user_id,status,total,shipping_name,shipping_phone,shipping_address,payment_method
  ) values (
    v_user,'placed',v_subtotal + v_delivery,p_name,p_phone,p_address,p_payment
  ) returning id into v_order_id;

  for v_cart in
    select ci.* from public.cart_items ci
    where ci.user_id = v_user
  loop
    select * into v_product from public.products where id = v_cart.product_id;
    insert into public.order_items (
      order_id,product_id,product_name,unit_price,quantity
    ) values (
      v_order_id,v_product.id,v_product.name,v_product.price,v_cart.quantity
    );
    update public.products
    set stock = stock - v_cart.quantity
    where id = v_product.id;
  end loop;

  delete from public.cart_items where user_id = v_user;
  return v_order_id;
end;
$$;

revoke all on function public.place_order(text,text,text,text) from public;
grant execute on function public.place_order(text,text,text,text) to authenticated;
notify pgrst, 'reload schema';

create or replace view public.sales_by_day
with (security_invoker=on)
as
select
  created_at::date as day,
  count(*)::integer as order_count,
  sum(total)::numeric(12,2) as revenue
from public.orders
where status <> 'cancelled'
group by created_at::date;
