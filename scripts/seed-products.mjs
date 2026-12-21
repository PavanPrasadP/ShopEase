import { createClient } from '@supabase/supabase-js'

const url = process.env.SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!url || !serviceRoleKey) {
  throw new Error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY for the one-time seed.')
}

const supabase = createClient(url, serviceRoleKey)

const categories = [
  { name: 'Electronics', slug: 'electronics' },
  { name: 'Fashion', slug: 'fashion' },
  { name: 'Home & Kitchen', slug: 'home-kitchen' },
  { name: 'Gaming', slug: 'gaming' },
  { name: 'Books', slug: 'books' },
  { name: 'Beauty', slug: 'beauty' },
]

const products = [
  {
    sku: 'ULX-DEMO-ELEC-001', category: 'electronics', name: 'Auralis Studio Wireless Headphones',
    description: 'Settle into rich, balanced sound with cushioned over-ear comfort and a long-lasting battery made for commutes, focus sessions, and slow weekends.',
    price: 4299, mrp: 5999, image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85',
    stock: 34, rating_avg: 4.7, rating_count: 186,
  },
  {
    sku: 'ULX-DEMO-ELEC-002', category: 'electronics', name: 'LumaBook Air 14 Laptop Stand',
    description: 'A slim, adjustable aluminium stand that lifts your screen to a comfortable eye line and keeps your workspace feeling open and organised.',
    price: 1899, mrp: 2499, image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
    stock: 52, rating_avg: 4.5, rating_count: 92,
  },
  {
    sku: 'ULX-DEMO-ELEC-003', category: 'electronics', name: 'Orbit Mini Bluetooth Speaker',
    description: 'Bring a clear, room-filling soundtrack to your desk or picnic with a compact speaker, tactile controls, and a durable fabric finish.',
    price: 2499, mrp: 3299, image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85',
    stock: 27, rating_avg: 4.6, rating_count: 143,
  },
  {
    sku: 'ULX-DEMO-ELEC-004', category: 'electronics', name: 'Nexa 20W Fast-Charge Power Bank',
    description: 'A pocket-friendly charging companion with a clean matte shell and dependable backup power for busy days away from the socket.',
    price: 1599, mrp: 2199, image_url: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=900&q=85',
    stock: 61, rating_avg: 4.4, rating_count: 78,
  },
  {
    sku: 'ULX-DEMO-FASH-001', category: 'fashion', name: 'Northline Everyday Canvas Sneakers',
    description: 'Lightweight low-top sneakers with a versatile neutral profile, softly padded lining, and a flexible sole for everyday city miles.',
    price: 2199, mrp: 2999, image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
    stock: 40, rating_avg: 4.6, rating_count: 211,
  },
  {
    sku: 'ULX-DEMO-FASH-002', category: 'fashion', name: 'Morrow Relaxed Cotton Overshirt',
    description: 'An easy layer in breathable cotton with a relaxed drape and considered details, designed to move from weekday plans to the weekend.',
    price: 1799, mrp: 2499, image_url: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85',
    stock: 28, rating_avg: 4.3, rating_count: 67,
  },
  {
    sku: 'ULX-DEMO-FASH-003', category: 'fashion', name: 'Solstice Ribbed Knit Tote',
    description: 'A roomy, soft-knit carryall with sturdy handles and a subtle texture that makes a polished everyday essential feel a little more personal.',
    price: 999, mrp: 1499, image_url: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85',
    stock: 45, rating_avg: 4.5, rating_count: 104,
  },
  {
    sku: 'ULX-DEMO-FASH-004', category: 'fashion', name: 'Tideway Classic Polarised Sunglasses',
    description: 'A timeless frame with comfortable lightweight arms and polarised lenses, ready for bright walks, road trips, and sunny café tables.',
    price: 1299, mrp: 1899, image_url: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=85',
    stock: 36, rating_avg: 4.4, rating_count: 83,
  },
  {
    sku: 'ULX-DEMO-HOME-001', category: 'home-kitchen', name: 'Gather Stoneware Serving Bowl Set',
    description: 'A set of two thoughtfully shaped stoneware bowls with a softly speckled glaze, made for relaxed dinners and generous shared salads.',
    price: 1499, mrp: 1999, image_url: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85',
    stock: 31, rating_avg: 4.7, rating_count: 128,
  },
  {
    sku: 'ULX-DEMO-HOME-002', category: 'home-kitchen', name: 'Arden Acacia Chopping Board',
    description: 'A durable acacia board with a warm natural grain and a generous prep surface that looks just as good set out for serving.',
    price: 899, mrp: 1299, image_url: 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=900&q=85',
    stock: 48, rating_avg: 4.5, rating_count: 74,
  },
  {
    sku: 'ULX-DEMO-HOME-003', category: 'home-kitchen', name: 'Linen & Loom Textured Cushion Cover',
    description: 'Refresh a favourite chair or sofa with a tactile woven cover in a calm, versatile shade, finished with a discreet concealed zip.',
    price: 699, mrp: 999, image_url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=85',
    stock: 57, rating_avg: 4.2, rating_count: 56,
  },
  {
    sku: 'ULX-DEMO-HOME-004', category: 'home-kitchen', name: 'Serein Pour-Over Coffee Dripper',
    description: 'Make a slower morning ritual of your brew with a minimal ceramic dripper designed for an even pour and easy everyday cleanup.',
    price: 1199, mrp: 1599, image_url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85',
    stock: 23, rating_avg: 4.8, rating_count: 163,
  },
  {
    sku: 'ULX-DEMO-GAME-001', category: 'gaming', name: 'Emberline Wireless Gaming Controller',
    description: 'A wireless game controller with responsive buttons, textured grips, and a comfortable shape for long play sessions.',
    price: 4299, mrp: 5499, image_url: 'https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=900&q=85',
    stock: 29, rating_avg: 4.6, rating_count: 117,
  },
  {
    sku: 'ULX-DEMO-GAME-002', category: 'gaming', name: 'ForgeCore Gaming Desktop PC',
    description: 'A performance-focused desktop tower with a clear side panel and a configurable setup for gaming and creative work.',
    price: 89999, mrp: 109999, image_url: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85',
    stock: 14, rating_avg: 4.7, rating_count: 88,
  },
  {
    sku: 'ULX-DEMO-GAME-003', category: 'gaming', name: 'NovaSound 7.1 Gaming Headset',
    description: 'An over-ear gaming headset with a cushioned fit, clear microphone, and immersive virtual surround sound.',
    price: 3499, mrp: 4499, image_url: 'https://images.unsplash.com/photo-1599669454699-248893623440?auto=format&fit=crop&w=900&q=85',
    stock: 33, rating_avg: 4.5, rating_count: 95,
  },
  {
    sku: 'ULX-DEMO-GAME-004', category: 'gaming', name: 'Keyforge RGB Mechanical Gaming Keyboard',
    description: 'A full-size mechanical keyboard with tactile switches, customizable RGB lighting, and dedicated media controls.',
    price: 3299, mrp: 4499, image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=85',
    stock: 26, rating_avg: 4.4, rating_count: 62,
  },
  {
    sku: 'ULX-DEMO-BOOK-001', category: 'books', name: 'The Quiet Art of Starting Again',
    description: 'A fictional, warmly observed collection of short reflections on fresh starts, small rituals, and finding room to think in a busy world.',
    price: 499, mrp: 699, image_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=85',
    stock: 25, rating_avg: 4.7, rating_count: 204,
  },
  {
    sku: 'ULX-DEMO-BOOK-002', category: 'books', name: 'Field Notes for Curious Cooks',
    description: 'A fictional kitchen companion of seasonal prompts, flavour pairings, and simple ideas for making everyday home cooking more playful.',
    price: 649, mrp: 899, image_url: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=900&q=85',
    stock: 19, rating_avg: 4.5, rating_count: 113,
  },
  {
    sku: 'ULX-DEMO-BOOK-003', category: 'books', name: 'Small Spaces, Thoughtful Places',
    description: 'A fictional visual guide to flexible layouts, clever storage, and the little design choices that help a compact home feel considered.',
    price: 799, mrp: 1099, image_url: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=85',
    stock: 16, rating_avg: 4.6, rating_count: 147,
  },
  {
    sku: 'ULX-DEMO-BOOK-004', category: 'books', name: 'A Map of Imaginary Islands',
    description: 'A fictional illustrated adventure through faraway islands, curious landmarks, and gentle mysteries for readers who love to wander.',
    price: 549, mrp: 749, image_url: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=900&q=85',
    stock: 22, rating_avg: 4.8, rating_count: 176,
  },
  {
    sku: 'ULX-DEMO-BEAUTY-001', category: 'beauty', name: 'Mira Dew Daily Face Serum',
    description: 'A lightweight fictional skincare serum concept with a smooth, fast-absorbing feel, packaged for a simple and refreshing morning routine.',
    price: 899, mrp: 1299, image_url: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85',
    stock: 41, rating_avg: 4.5, rating_count: 132,
  },
  {
    sku: 'ULX-DEMO-BEAUTY-002', category: 'beauty', name: 'Petal Theory Botanical Hand Cream',
    description: 'A fictional pocket-sized hand cream with a soft botanical scent and a non-greasy finish for a small moment of care on the go.',
    price: 349, mrp: 499, image_url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85',
    stock: 58, rating_avg: 4.4, rating_count: 79,
  },
  {
    sku: 'ULX-DEMO-BEAUTY-003', category: 'beauty', name: 'Cloudveil Mineral Sunscreen SPF 30',
    description: 'A fictional daily sunscreen concept with a comfortable lightweight texture and a smooth finish, designed to sit easily beneath makeup.',
    price: 599, mrp: 799, image_url: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=85',
    stock: 37, rating_avg: 4.3, rating_count: 101,
  },
  {
    sku: 'ULX-DEMO-BEAUTY-004', category: 'beauty', name: 'Lilt Studio Everyday Makeup Brush Set',
    description: 'A fictional set of soft-touch brushes for simple everyday makeup, with easy-grip handles and a neat pouch for tidy storage.',
    price: 749, mrp: 999, image_url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85',
    stock: 26, rating_avg: 4.6, rating_count: 119,
  },
]

function normalize(value) {
  return value.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

const skuSet = new Set(products.map((product) => product.sku))
if (skuSet.size !== products.length) {
  throw new Error('The sample catalogue contains duplicate SKUs.')
}

let { data: existingCategories, error } = await supabase
  .from('categories')
  .select('id,name,slug')
if (error) throw new Error(`Could not read categories: ${error.message}`)

const categoryIds = new Map()
for (const category of categories) {
  let existing = existingCategories.find((item) =>
    normalize(item.name) === normalize(category.name) || normalize(item.slug) === normalize(category.slug),
  )

  if (!existing) {
    const result = await supabase.from('categories').insert(category).select('id,name,slug').single()
    if (result.error && result.error.code !== '23505') {
      throw new Error(`Could not add category "${category.name}": ${result.error.message}`)
    }

    if (result.data) {
      existing = result.data
      existingCategories = [...existingCategories, result.data]
    } else {
      const refreshed = await supabase.from('categories').select('id,name,slug')
      if (refreshed.error) throw new Error(`Could not re-read categories: ${refreshed.error.message}`)
      existingCategories = refreshed.data
      existing = existingCategories.find((item) =>
        normalize(item.name) === normalize(category.name) || normalize(item.slug) === normalize(category.slug),
      )
      if (!existing) throw new Error(`Category "${category.name}" conflicts with an existing category.`)
    }
  }

  categoryIds.set(category.slug, existing.id)
}

const rows = products.map(({ category, ...product }) => {
  const categoryId = categoryIds.get(category)
  if (!categoryId) throw new Error(`No existing category found for ${product.sku}.`)
  return { ...product, category_id: categoryId, is_active: true }
})

const { data: inserted, error: insertError } = await supabase
  .from('products')
  .upsert(rows, { onConflict: 'sku', ignoreDuplicates: true })
  .select('sku')
if (insertError) throw new Error(`Could not seed sample products: ${insertError.message}`)

const insertedCount = inserted?.length || 0
console.log(`Inserted ${insertedCount} fictional products; left ${products.length - insertedCount} existing SKUs unchanged.`)
