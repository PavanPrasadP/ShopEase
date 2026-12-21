import { isSupabaseConfigured, supabase } from '../../lib/supabase'

export async function fetchCategories() {
  if (!isSupabaseConfigured) return { data: [], error: null }
  return supabase.from('categories').select('*').order('name')
}

export async function fetchProducts({ page = 1, limit = 12, search = '', category = '', minPrice = '', maxPrice = '', rating = '', inStock = false, sort = 'featured' } = {}) {
  if (!isSupabaseConfigured) return { data: [], count: 0, error: null }

  const categoryJoin = category ? 'categories!inner' : 'categories'
  let query = supabase
    .from('products')
    .select(`*,category:${categoryJoin}(id,name,slug)`, { count: 'exact' })
    .eq('is_active', true)

  if (search) query = query.ilike('name', `%${search}%`)
  if (category) query = query.eq('category.slug', category)
  if (minPrice !== '') query = query.gte('price', Number(minPrice))
  if (maxPrice !== '') query = query.lte('price', Number(maxPrice))
  if (rating) query = query.gte('rating_avg', Number(rating))
  if (inStock) query = query.gt('stock', 0)

  if (sort === 'price-low') query = query.order('price', { ascending: true })
  else if (sort === 'price-high') query = query.order('price', { ascending: false })
  else if (sort === 'newest') query = query.order('created_at', { ascending: false })
  else if (sort === 'rating') query = query.order('rating_avg', { ascending: false })
  else query = query.order('created_at', { ascending: false })

  const start = (page - 1) * limit
  const { data, count, error } = await query.range(start, start + limit - 1)
  return { data: data || [], count: count || 0, error }
}

export async function fetchProductById(id) {
  if (!isSupabaseConfigured) return { data: null, error: null }
  return supabase
    .from('products')
    .select('*,category:categories(id,name,slug)')
    .eq('id', id)
    .eq('is_active', true)
    .maybeSingle()
}

export async function fetchSimilarProducts(categoryId, excludeId) {
  if (!isSupabaseConfigured) return { data: [], error: null }
  let query = supabase
    .from('products')
    .select('*,category:categories(id,name,slug)')
    .eq('is_active', true)
    .neq('id', excludeId)
    .limit(4)
  if (categoryId) query = query.eq('category_id', categoryId)
  return query
}
