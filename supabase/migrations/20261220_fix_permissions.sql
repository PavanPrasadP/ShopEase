grant usage on schema public to anon, authenticated;

grant select on public.categories to anon, authenticated;
grant select on public.products to anon, authenticated;

grant select, update on public.profiles to authenticated;
grant all on public.wishlist to authenticated;
grant all on public.cart_items to authenticated;
grant select on public.orders to authenticated;
grant select on public.order_items to authenticated;

grant select on public.sales_by_day to authenticated;
