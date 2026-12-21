WITH seed_products (
  sku,
  category_slug,
  name,
  description,
  price,
  mrp,
  image_url,
  stock,
  rating_avg,
  rating_count
) AS (
  VALUES
    ('ULX-MORE-BEAUTY-001', 'beauty', 'Serein Hydrating Face Serum', 'A lightweight daily serum with a smooth finish, designed to layer comfortably into a simple skincare routine.', 899.00, 1299.00, 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85', 32, 4.6, 87),
    ('ULX-MORE-BEAUTY-002', 'beauty', 'Nila Botanics Hand Cream', 'A pocket-sized hand cream with a soft botanical scent and a non-greasy feel for everyday use.', 349.00, 499.00, 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85', 45, 4.4, 63),
    ('ULX-MORE-BEAUTY-003', 'beauty', 'Aster Daily SPF 30 Lotion', 'A comfortable daily sunscreen lotion with a lightweight texture that sits well beneath makeup.', 699.00, 999.00, 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85', 27, 4.5, 102),
    ('ULX-MORE-BEAUTY-004', 'beauty', 'Veda Rosewater Face Mist', 'A fine facial mist with a refreshing rosewater scent, packed in a handy bottle for a quick refresh.', 449.00, 649.00, 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85', 38, 4.3, 54),
    ('ULX-MORE-BEAUTY-005', 'beauty', 'Kindred Nourishing Lip Balm', 'A smooth, everyday lip balm with a soft finish and a compact tin that slips easily into a pocket or bag.', 199.00, 299.00, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85', 49, 4.5, 119),
    ('ULX-MORE-BEAUTY-006', 'beauty', 'Oat & Amber Gentle Cleanser', 'A mild daily face cleanser with a creamy lather that rinses clean without leaving a heavy feel.', 549.00, 799.00, 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=85', 21, 4.4, 71),
    ('ULX-MORE-BOOK-001', 'books', 'The Lanterns of Hollowmere', 'A fictional novel by Mira Wrenfield about a quiet lakeside town where old lanterns guide a young mapmaker home.', 499.00, 699.00, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85', 24, 4.7, 94),
    ('ULX-MORE-BOOK-002', 'books', 'A Season for Small Things', 'A fictional collection of gentle essays by Elian North on noticing everyday details and making space for slower days.', 429.00, 599.00, 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=900&q=85', 31, 4.5, 76),
    ('ULX-MORE-BOOK-003', 'books', 'The Cartographer''s Teacup', 'A fictional adventure by Rowan Bellamy about a curious teacup that reveals a different hidden map with every brew.', 599.00, 849.00, 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=85', 18, 4.6, 112),
    ('ULX-MORE-BOOK-004', 'books', 'Where the Blue Orchard Ends', 'A fictional coming-of-age story by Tamsin Vale, set among hillside orchards and a village preparing for change.', 549.00, 749.00, 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=85', 42, 4.4, 58),
    ('ULX-MORE-BOOK-005', 'books', 'Mosslight at the Last Station', 'A fictional mystery by Orin Fable about a night train, a forgotten station, and a garden growing beneath its platform.', 649.00, 899.00, 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85', 16, 4.8, 137),
    ('ULX-MORE-BOOK-006', 'books', 'A Pocketful of Rain', 'A fictional short-story collection by Liora Fen, following unexpected friendships through a rainy coastal neighbourhood.', 399.00, 549.00, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=900&q=85', 35, 4.3, 49)
)
INSERT INTO public.products (
  sku,
  name,
  description,
  price,
  mrp,
  category_id,
  image_url,
  stock,
  rating_avg,
  rating_count,
  is_active
)
SELECT
  seed_products.sku,
  seed_products.name,
  seed_products.description,
  seed_products.price,
  seed_products.mrp,
  categories.id,
  seed_products.image_url,
  seed_products.stock,
  seed_products.rating_avg,
  seed_products.rating_count,
  true
FROM seed_products
JOIN public.categories AS categories
  ON categories.slug = seed_products.category_slug
ON CONFLICT (sku) DO NOTHING;
