-- products has no slug column; match the seeded SKU and a slug derived from name.
UPDATE public.products AS product
SET image_url = updates.image_url
FROM (
  VALUES
    ('ULX-SQL-ELEC-001', 'nova-wireless-earbuds', 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-ELEC-002', 'orbit-smartwatch', 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-ELEC-003', 'ember-portable-bluetooth-speaker', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-ELEC-004', 'aero-65w-usb-c-charger', 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-FASH-001', 'northline-cotton-crew-t-shirt', 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-FASH-002', 'solace-everyday-zip-hoodie', 'https://images.unsplash.com/photo-1614214191247-5b2d3a734f1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-FASH-003', 'meridian-canvas-sneakers', 'https://images.unsplash.com/photo-1676379760823-ebf91f45de0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-FASH-004', 'aria-compact-crossbody-bag', 'https://images.unsplash.com/photo-1620786514684-ff35b5aae55e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-HOME-001', 'haven-stoneware-mug-set', 'https://images.unsplash.com/photo-1590422749897-47036da0b0ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-HOME-002', 'alder-touch-table-lamp', 'https://images.unsplash.com/photo-1517991104123-1d56a6e81ed9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-HOME-003', 'solstice-cotton-bedsheet-set', 'https://images.unsplash.com/photo-1702908343185-d7274de2254a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-HOME-004', 'terra-self-watering-planter', 'https://images.unsplash.com/photo-1702568227996-0d39769fd2ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-BOOK-001', 'the-quiet-morning-journal', 'https://images.unsplash.com/photo-1654542645651-5196f4931cd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-BOOK-002', 'the-everyday-cookhouse', 'https://images.unsplash.com/photo-1542010589005-d1eacc3918f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-BOOK-003', 'atlas-of-imaginary-places', 'https://images.unsplash.com/photo-1451988336904-b1a6e8846746?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-BOOK-004', 'a-practical-guide-to-urban-gardening', 'https://images.unsplash.com/photo-1768282768597-7475cfc8ff3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080'),
    ('ULX-SQL-GAME-001', 'emberline-wireless-gaming-controller', 'https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=900&q=85'),
    ('ULX-SQL-GAME-002', 'forgecore-gaming-desktop-pc', 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85'),
    ('ULX-SQL-GAME-003', 'novasound-7-1-gaming-headset', 'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=85'),
    ('ULX-SQL-GAME-004', 'keyforge-rgb-mechanical-gaming-keyboard', 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85')
) AS updates(sku, product_slug, image_url)
WHERE product.sku = updates.sku
  AND lower(
    regexp_replace(
      regexp_replace(product.name, '[^a-zA-Z0-9]+', '-', 'g'),
      '(^-|-$)', '', 'g'
    )
  ) = updates.product_slug
  AND product.image_url IS DISTINCT FROM updates.image_url;
