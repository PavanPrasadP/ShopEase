BEGIN;

DO $$
DECLARE
  old_home_id uuid;
  home_kitchen_id uuid;
  gaming_id uuid;
BEGIN
  SELECT id INTO old_home_id
  FROM public.categories
  WHERE name = 'Home' AND slug = 'home';

  SELECT id INTO home_kitchen_id
  FROM public.categories
  WHERE name = 'Home & Kitchen'
  ORDER BY (slug = 'home-kitchen') DESC, slug
  LIMIT 1;

  SELECT id INTO gaming_id
  FROM public.categories
  WHERE slug = 'gaming';

  IF gaming_id IS NULL THEN
    SELECT id INTO gaming_id
    FROM public.categories
    WHERE slug IN ('sports-fitness', 'sports')
       OR lower(name) IN ('sports & fitness', 'sports')
    ORDER BY CASE
      WHEN slug = 'sports-fitness' THEN 0
      WHEN slug = 'sports' THEN 1
      ELSE 2
    END
    LIMIT 1;

    IF gaming_id IS NULL THEN
      INSERT INTO public.categories (name, slug)
      VALUES ('Gaming', 'gaming')
      RETURNING id INTO gaming_id;
    ELSE
      UPDATE public.categories
      SET name = 'Gaming', slug = 'gaming'
      WHERE id = gaming_id;
    END IF;
  ELSE
    UPDATE public.categories
    SET name = 'Gaming'
    WHERE id = gaming_id;
  END IF;

  IF old_home_id IS NOT NULL THEN
    IF home_kitchen_id IS NULL THEN
      RAISE EXCEPTION 'Cannot merge Home: the Home & Kitchen category does not exist.';
    END IF;

    UPDATE public.products
    SET category_id = home_kitchen_id
    WHERE category_id = old_home_id;

    DELETE FROM public.categories
    WHERE id = old_home_id;
  END IF;

  UPDATE public.products
  SET category_id = gaming_id
  WHERE category_id IN (
    SELECT id
    FROM public.categories
    WHERE id <> gaming_id
      AND (
        slug IN ('sports-fitness', 'sports')
        OR lower(name) IN ('sports & fitness', 'sports')
      )
  );

  DELETE FROM public.categories
  WHERE id <> gaming_id
    AND (
      slug IN ('sports-fitness', 'sports')
      OR lower(name) IN ('sports & fitness', 'sports')
    );

  UPDATE public.products
  SET is_active = false
  WHERE sku IN (
    'ULX-DEMO-SPORT-001',
    'ULX-DEMO-SPORT-002',
    'ULX-DEMO-SPORT-003',
    'ULX-DEMO-SPORT-004',
    'ULX-SQL-SPORT-001',
    'ULX-SQL-SPORT-002',
    'ULX-SQL-SPORT-003',
    'ULX-SQL-SPORT-004'
  );
END;
$$;

COMMIT;
