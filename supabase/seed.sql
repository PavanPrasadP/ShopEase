INSERT INTO public.categories (name, slug)
VALUES
  ('Electronics', 'electronics'),
  ('Fashion', 'fashion'),
  ('Home', 'home'),
  ('Books', 'books'),
  ('Gaming', 'gaming')
ON CONFLICT (slug) DO NOTHING;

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
  sample.sku,
  sample.name,
  sample.description,
  sample.price,
  sample.mrp,
  category.id,
  sample.image_url,
  sample.stock,
  sample.rating_avg,
  sample.rating_count,
  true
FROM (
  VALUES
    ('ULX-SQL-ELEC-001', 'electronics', 'Nova Wireless Earbuds', 'Compact wireless earbuds with a balanced sound profile and a comfortable fit for daily listening.', 2499.00, 3499.00, 'https://placehold.co/600x600/png?text=Nova+Wireless+Earbuds', 28, 4.6, 124),
    ('ULX-SQL-ELEC-002', 'electronics', 'Orbit Smartwatch', 'A clean everyday smartwatch with activity tracking, message alerts, and a bright touch display.', 4299.00, 5999.00, 'https://placehold.co/600x600/png?text=Orbit+Smartwatch', 22, 4.5, 96),
    ('ULX-SQL-ELEC-003', 'electronics', 'Ember Portable Bluetooth Speaker', 'A compact speaker with clear, room-filling audio and a durable finish for home or travel.', 1899.00, 2799.00, 'https://placehold.co/600x600/png?text=Ember+Portable+Bluetooth+Speaker', 31, 4.4, 83),
    ('ULX-SQL-ELEC-004', 'electronics', 'Aero 65W USB-C Charger', 'A lightweight fast charger with a foldable plug for powering compatible devices at home or on the go.', 1299.00, 1799.00, 'https://placehold.co/600x600/png?text=Aero+65W+USB-C+Charger', 45, 4.7, 152),
    ('ULX-SQL-FASH-001', 'fashion', 'Northline Cotton Crew T-Shirt', 'A soft, breathable cotton tee with a versatile fit that works comfortably through the week.', 799.00, 1199.00, 'https://placehold.co/600x600/png?text=Northline+Cotton+Crew+T-Shirt', 40, 4.3, 74),
    ('ULX-SQL-FASH-002', 'fashion', 'Solace Everyday Zip Hoodie', 'A cosy mid-weight hoodie with a smooth zip front and easy pockets for relaxed everyday layering.', 1899.00, 2699.00, 'https://placehold.co/600x600/png?text=Solace+Everyday+Zip+Hoodie', 21, 4.5, 88),
    ('ULX-SQL-FASH-003', 'fashion', 'Meridian Canvas Sneakers', 'Low-profile canvas sneakers with a flexible sole and cushioned lining for casual daily wear.', 2199.00, 3199.00, 'https://placehold.co/600x600/png?text=Meridian+Canvas+Sneakers', 18, 4.4, 63),
    ('ULX-SQL-FASH-004', 'fashion', 'Aria Compact Crossbody Bag', 'A lightweight crossbody bag with an adjustable strap and organised pockets for daily essentials.', 1499.00, 2199.00, 'https://placehold.co/600x600/png?text=Aria+Compact+Crossbody+Bag', 34, 4.6, 107),
    ('ULX-SQL-HOME-001', 'home', 'Haven Stoneware Mug Set', 'A pair of glazed stoneware mugs with a comfortable handle and a simple look for everyday coffee or tea.', 899.00, 1299.00, 'https://placehold.co/600x600/png?text=Haven+Stoneware+Mug+Set', 30, 4.7, 91),
    ('ULX-SQL-HOME-002', 'home', 'Alder Touch Table Lamp', 'A compact bedside lamp with a soft ambient glow and a touch control for easy evening use.', 1799.00, 2499.00, 'https://placehold.co/600x600/png?text=Alder+Touch+Table+Lamp', 16, 4.5, 57),
    ('ULX-SQL-HOME-003', 'home', 'Solstice Cotton Bedsheet Set', 'A breathable cotton bedsheet set with a smooth finish and coordinating pillow covers for a calm bedroom refresh.', 2499.00, 3499.00, 'https://placehold.co/600x600/png?text=Solstice+Cotton+Bedsheet+Set', 12, 4.4, 69),
    ('ULX-SQL-HOME-004', 'home', 'Terra Self-Watering Planter', 'A modern planter with a built-in water reservoir that helps keep small indoor plants hydrated between waterings.', 999.00, 1499.00, 'https://placehold.co/600x600/png?text=Terra+Self-Watering+Planter', 25, 4.2, 42),
    ('ULX-SQL-BOOK-001', 'books', 'The Quiet Morning Journal', 'A guided journal with thoughtful prompts and plenty of space for notes, plans, and daily reflections.', 399.00, 599.00, 'https://placehold.co/600x600/png?text=The+Quiet+Morning+Journal', 50, 4.6, 138),
    ('ULX-SQL-BOOK-002', 'books', 'The Everyday Cookhouse', 'A friendly home-cooking collection of simple recipes and practical ideas for relaxed meals.', 599.00, 899.00, 'https://placehold.co/600x600/png?text=The+Everyday+Cookhouse', 23, 4.5, 112),
    ('ULX-SQL-BOOK-003', 'books', 'Atlas of Imaginary Places', 'An illustrated fictional atlas filled with curious maps, faraway landscapes, and inviting travel tales.', 749.00, 1099.00, 'https://placehold.co/600x600/png?text=Atlas+of+Imaginary+Places', 17, 4.8, 205),
    ('ULX-SQL-BOOK-004', 'books', 'A Practical Guide to Urban Gardening', 'A concise guide to growing herbs and vegetables in small spaces, balconies, and sunny windowsills.', 499.00, 749.00, 'https://placehold.co/600x600/png?text=A+Practical+Guide+to+Urban+Gardening', 30, 4.3, 76),
    ('ULX-SQL-GAME-001', 'gaming', 'Emberline Wireless Gaming Controller', 'A wireless game controller with responsive buttons, textured grips, and a comfortable shape for long play sessions.', 4299.00, 5499.00, 'https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=900&q=85', 29, 4.6, 117),
    ('ULX-SQL-GAME-002', 'gaming', 'ForgeCore Gaming Desktop PC', 'A performance-focused desktop tower with a clear side panel and a configurable setup for gaming and creative work.', 89999.00, 109999.00, 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85', 14, 4.7, 88),
    ('ULX-SQL-GAME-003', 'gaming', 'NovaSound 7.1 Gaming Headset', 'An over-ear gaming headset with a cushioned fit, clear microphone, and immersive virtual surround sound.', 3499.00, 4499.00, 'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=85', 33, 4.5, 95),
    ('ULX-SQL-GAME-004', 'gaming', 'Keyforge RGB Mechanical Gaming Keyboard', 'A full-size mechanical keyboard with tactile switches, customizable RGB lighting, and dedicated media controls.', 3299.00, 4499.00, 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85', 26, 4.4, 62)
) AS sample (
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
)
JOIN public.categories AS category
  ON category.slug = sample.category_slug
ON CONFLICT (sku) DO NOTHING;
