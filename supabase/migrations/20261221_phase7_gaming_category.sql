begin;

do $$
declare
  gaming_id uuid;
begin
  select id
  into gaming_id
  from public.categories
  where slug = 'gaming';

  if gaming_id is null then
    select id
    into gaming_id
    from public.categories
    where slug in ('sports-fitness', 'sports')
       or lower(name) in ('sports & fitness', 'sports')
    order by case
      when slug = 'sports-fitness' then 0
      when slug = 'sports' then 1
      else 2
    end
    limit 1;

    if gaming_id is null then
      insert into public.categories (name, slug)
      values ('Gaming', 'gaming')
      returning id into gaming_id;
    else
      update public.categories
      set name = 'Gaming',
          slug = 'gaming'
      where id = gaming_id;
    end if;
  else
    update public.categories
    set name = 'Gaming'
    where id = gaming_id;
  end if;

  update public.products
  set category_id = gaming_id
  where category_id in (
    select id
    from public.categories
    where id <> gaming_id
      and (
        slug in ('sports-fitness', 'sports')
        or lower(name) in ('sports & fitness', 'sports')
      )
  );

  update public.products
  set is_active = false
  where sku in (
    'ULX-DEMO-SPORT-001',
    'ULX-DEMO-SPORT-002',
    'ULX-DEMO-SPORT-003',
    'ULX-DEMO-SPORT-004',
    'ULX-SQL-SPORT-001',
    'ULX-SQL-SPORT-002',
    'ULX-SQL-SPORT-003',
    'ULX-SQL-SPORT-004'
  );

  delete from public.categories
  where id <> gaming_id
    and (
      slug in ('sports-fitness', 'sports')
      or lower(name) in ('sports & fitness', 'sports')
    );
end;
$$;

commit;
