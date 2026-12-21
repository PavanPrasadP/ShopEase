import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Minus, Plus, ShoppingCart } from 'lucide-react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { fetchCategories, fetchProductById, fetchProducts, fetchSimilarProducts } from '../features/products/productApi'
import ProductCard from '../features/products/ProductCard'
import { Badge, Button, EmptyState, Rating, Select, Skeleton, Toast } from '../components/common/UI'

const slides = [
  { eyebrow: 'The everyday collection', title: 'Well-made finds for modern living.', copy: 'Considered essentials, selected for quality and ease.' },
  { eyebrow: 'Seasonal edit', title: 'Fresh styles for every room.', copy: 'Discover useful pieces with lasting appeal.' },
  { eyebrow: 'Member offers', title: 'More value in every basket.', copy: 'Free delivery on orders above ₹499.' },
]

const electronicsCategoryImage = {
  image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  tint: '#E1E9E8',
}
const fashionCategoryImage = {
  image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  tint: '#F0E8E1',
}
const homeCategoryImage = {
  image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  tint: '#EAEAE1',
}
const homeLivingCategoryImage = {
  image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  tint: '#EAEAE1',
}
const bookCategoryImage = {
  image: 'https://images.unsplash.com/photo-1610116306796-6fea9f4fae38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  tint: '#ECE7DE',
}
const gamingCategoryImage = {
  image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85',
  tint: '#E6E7F0',
}
const beautyCategoryImage = {
  image: 'https://images.unsplash.com/photo-1580870069867-74c57ee1bb07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  tint: '#F0E5E3',
}
const groceriesCategoryImage = {
  image: 'https://images.unsplash.com/photo-1557844352-761f2565b576?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  tint: '#E8EBDD',
}
const motorcycleCategoryImage = {
  image: 'https://images.unsplash.com/photo-1508357941501-0924cf312bbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  tint: '#EEE5E1',
}
const vehicleCategoryImage = {
  image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
  tint: '#E5E9EC',
}
const categoryImages = {
  electronics: electronicsCategoryImage,
  laptops: electronicsCategoryImage,
  'mobile-accessories': electronicsCategoryImage,
  smartphones: electronicsCategoryImage,
  tablets: electronicsCategoryImage,
  fashion: fashionCategoryImage,
  'mens-shirts': fashionCategoryImage,
  'mens-shoes': fashionCategoryImage,
  'womens-bags': fashionCategoryImage,
  'womens-dresses': fashionCategoryImage,
  'womens-jewellery': fashionCategoryImage,
  'womens-shoes': fashionCategoryImage,
  tops: fashionCategoryImage,
  sunglasses: fashionCategoryImage,
  home: homeLivingCategoryImage,
  'home-kitchen': homeCategoryImage,
  'home-and-kitchen': homeCategoryImage,
  furniture: homeLivingCategoryImage,
  'home-decoration': homeLivingCategoryImage,
  'kitchen-accessories': homeCategoryImage,
  groceries: groceriesCategoryImage,
  books: bookCategoryImage,
  gaming: gamingCategoryImage,
  'gaming-pcs': gamingCategoryImage,
  'gaming-accessories': gamingCategoryImage,
  sports: gamingCategoryImage,
  'sports-fitness': gamingCategoryImage,
  'sports-and-fitness': gamingCategoryImage,
  motorcycle: motorcycleCategoryImage,
  vehicle: vehicleCategoryImage,
  beauty: beautyCategoryImage,
  fragrances: beautyCategoryImage,
  'skin-care': beautyCategoryImage,
}

export function HomePage() {
  const [slide, setSlide] = useState(0)
  const [categories, setCategories] = useState([])
  const [featured, setFeatured] = useState([])
  const [deals, setDeals] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), 6000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    Promise.all([fetchCategories(), fetchProducts({ limit: 8, sort: 'featured' })])
      .then(([categoryResult, productResult]) => {
        setCategories(categoryResult.data || [])
        const products = productResult.data || []
        setFeatured(products.slice(0, 4))
        setDeals(products.filter((product) => Number(product.mrp) > Number(product.price)).slice(0, 4))
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <main>
      <section className="home-hero" aria-label="Promotions">
        <div className="hero-slide">
          <p className="eyebrow">{slides[slide].eyebrow}</p>
          <h1>{slides[slide].title}</h1>
          <p>{slides[slide].copy}</p>
          <Link to="/products"><Button>Shop the collection</Button></Link>
        </div>
        <div className="hero-dots">
          {slides.map((item, index) => <button key={item.title} type="button" className={index === slide ? 'active' : ''} onClick={() => setSlide(index)} aria-label={`Show slide ${index + 1}`} />)}
        </div>
        <button className="hero-arrow hero-prev" type="button" onClick={() => setSlide((slide - 1 + slides.length) % slides.length)} aria-label="Previous slide"><ChevronLeft /></button>
        <button className="hero-arrow hero-next" type="button" onClick={() => setSlide((slide + 1) % slides.length)} aria-label="Next slide"><ChevronRight /></button>
      </section>

      <section className="home-section reveal">
        <div className="section-heading"><div><p className="eyebrow">Browse the range</p><h2>Popular categories</h2></div><Link to="/products">View all</Link></div>
        {loading ? <div className="category-grid">{[1, 2, 3, 4].map((item) => <Skeleton key={item} className="category-skeleton" />)}</div> : categories.length ? (
          <div className="category-grid">
            {categories.map((category) => {
              const visual = categoryImages[category.slug] || homeCategoryImage
              return (
                <Link
                  className="category-card"
                  key={category.id}
                  to={`/products?category=${encodeURIComponent(category.slug)}`}
                  style={{ '--category-tint': visual.tint }}
                >
                  <span className="category-card-image">
                    <img src={visual.image} alt={`${category.name} collection`} loading="lazy" />
                  </span>
                  <strong>{category.name}</strong>
                </Link>
              )
            })}
          </div>
        ) : <EmptyState title="Categories will appear here" description="Add categories and active products in Supabase." />}
      </section>

      {deals.length > 0 && (
        <section className="home-section reveal">
          <div className="section-heading"><div><p className="eyebrow">Limited-time value</p><h2>Deals of the day</h2></div></div>
          <div className="product-grid">{deals.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        </section>
      )}

      <section className="home-section reveal">
        <div className="section-heading"><div><p className="eyebrow">Customer favourites</p><h2>Featured products</h2></div><Link to="/products">View all</Link></div>
        {loading ? <div className="product-grid">{[1, 2, 3, 4].map((item) => <Skeleton key={item} className="product-skeleton" />)}</div> : featured.length ? (
          <div className="product-grid">{featured.map((product) => <ProductCard key={product.id} product={product} />)}</div>
        ) : <EmptyState title="Your collection is ready" description="Once Supabase is configured and products are added, they will appear here." action={<Link to="/products"><Button variant="secondary">Open catalogue</Button></Link>} />}
      </section>
    </main>
  )
}

export function ProductCataloguePage() {
  const [params, setParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const page = Number(params.get('page') || 1)

  const filters = useMemo(() => ({
    search: params.get('search') || '',
    category: params.get('category') || '',
    minPrice: params.get('minPrice') || '',
    maxPrice: params.get('maxPrice') || '',
    rating: params.get('rating') || '',
    inStock: params.get('inStock') === 'true',
    sort: params.get('sort') || 'featured',
  }), [params])

  useEffect(() => {
    fetchCategories().then(({ data }) => setCategories(data || []))
  }, [])

  useEffect(() => {
    setLoading(true)
    setError('')
    fetchProducts({ ...filters, page, limit: 12 }).then(({ data, count: total, error: requestError }) => {
      setProducts(data)
      setCount(total)
      if (requestError) setError(requestError.message)
    }).finally(() => setLoading(false))
  }, [filters, page])

  function updateFilter(name, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(name, value)
    else next.delete(name)
    next.delete('page')
    setParams(next)
  }

  const totalPages = Math.ceil(count / 12)

  return (
    <section className="catalogue-page page">
      <header className="catalogue-heading"><div><p className="eyebrow">ShopEase collection</p><h1>All products</h1><p className="catalogue-disclaimer">Fictional sample products for demonstration only — not for sale.</p></div><p>{count} {count === 1 ? 'product' : 'products'}</p></header>
      <div className="catalogue-layout">
        <aside className="filters-panel">
          <h2>Filters</h2>
          <Select label="Category" value={filters.category} onChange={(event) => updateFilter('category', event.target.value)}>
            <option value="">All categories</option>
            {categories.map((category) => <option key={category.id} value={category.slug}>{category.name}</option>)}
          </Select>
          <div className="field"><label htmlFor="min-price">Price range</label><div className="price-range"><input id="min-price" type="number" min="0" placeholder="Min" value={filters.minPrice} onChange={(event) => updateFilter('minPrice', event.target.value)} /><input aria-label="Maximum price" type="number" min="0" placeholder="Max" value={filters.maxPrice} onChange={(event) => updateFilter('maxPrice', event.target.value)} /></div></div>
          <Select label="Minimum rating" value={filters.rating} onChange={(event) => updateFilter('rating', event.target.value)}>
            <option value="">Any rating</option><option value="4">4 stars and up</option><option value="3">3 stars and up</option>
          </Select>
          <label className="check-filter"><input type="checkbox" checked={filters.inStock} onChange={(event) => updateFilter('inStock', event.target.checked ? 'true' : '')} />In stock only</label>
        </aside>
        <div className="catalogue-results">
          <div className="catalogue-toolbar">
            <input type="search" aria-label="Search catalogue" placeholder="Search products" value={filters.search} onChange={(event) => updateFilter('search', event.target.value)} />
            <Select label="Sort" value={filters.sort} onChange={(event) => updateFilter('sort', event.target.value)}>
              <option value="featured">Featured</option><option value="price-low">Price: Low to High</option><option value="price-high">Price: High to Low</option><option value="newest">Newest</option><option value="rating">Highest Rated</option>
            </Select>
          </div>
          {loading ? <div className="product-grid">{[1, 2, 3, 4, 5, 6].map((item) => <Skeleton key={item} className="product-skeleton" />)}</div> : error ? <EmptyState title="Unable to load products" description={error} /> : products.length ? (
            <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>
          ) : <EmptyState title="No products found" description="Try clearing filters or choose another category." />}
          {totalPages > 1 && <nav className="pagination" aria-label="Catalogue pages">{[...Array(totalPages)].slice(0, 7).map((_, index) => { const number = index + 1; return <button type="button" key={number} className={number === page ? 'active' : ''} onClick={() => updateFilter('page', String(number))}>{number}</button> })}</nav>}
        </div>
      </div>
    </section>
  )
}

export function ProductDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const { user } = useAuth()
  const [product, setProduct] = useState(null)
  const [similar, setSimilar] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    setLoading(true)
    fetchProductById(id).then(({ data, error }) => {
      if (error) setToast({ tone: 'danger', message: error.message })
      setProduct(data)
      if (data) {
        const viewed = JSON.parse(localStorage.getItem('shopease-recently-viewed') || '[]')
        const next = [data.id, ...viewed.filter((item) => item !== data.id)].slice(0, 8)
        localStorage.setItem('shopease-recently-viewed', JSON.stringify(next))
        fetchSimilarProducts(data.category_id, data.id).then((result) => setSimilar(result.data || []))
      }
    }).finally(() => setLoading(false))
  }, [id])

  if (loading) return <section className="page"><div className="detail-layout"><Skeleton className="detail-image-skeleton" /><div><Skeleton /><Skeleton /><Skeleton /></div></div></section>
  if (!product) return <section className="page"><EmptyState title="Product not found" description="This product may be unavailable or inactive." action={<Link to="/products"><Button>Browse products</Button></Link>} /></section>

  const mrp = Number(product.mrp || 0)
  const price = Number(product.price || 0)
  const discount = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0

  function addToCart() {
    addItem(product, quantity)
    setToast({ tone: 'success', message: `${product.name} added to your cart.` })
  }

  return (
    <section className="page product-details-page">
      <div className="detail-layout">
        <div className="detail-image">{product.image_url ? <img src={product.image_url} alt={product.name} /> : <div className="product-image-placeholder">ShopEase</div>}</div>
        <div className="detail-info">
          <p className="eyebrow">{product.category?.name || 'ShopEase selection'}</p>
          <h1>{product.name}</h1>
          <Rating value={product.rating_avg || 0} count={product.rating_count || 0} />
          <div className="detail-price"><strong>₹{price.toLocaleString('en-IN')}</strong>{mrp > price && <><del>₹{mrp.toLocaleString('en-IN')}</del><Badge tone="danger">{discount}% off</Badge></>}</div>
          {product.stock > 0 ? <Badge tone="success">In stock</Badge> : <Badge tone="neutral">Out of stock</Badge>}
          {product.stock <= 5 && product.stock > 0 && <p className="stock-note">Only {product.stock} left</p>}
          <p className="detail-description">{product.description || 'A carefully selected ShopEase product.'}</p>
          <div className="purchase-row">
            <div className="quantity-selector"><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus /></button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}><Plus /></button></div>
            <Button disabled={product.stock === 0} onClick={addToCart}><ShoppingCart size={18} />Add to cart</Button>
            <Button variant="secondary" disabled={product.stock === 0} onClick={() => { addToCart(); navigate('/checkout') }}>Buy now</Button>
          </div>
          {!user && <p className="signin-note"><Link to="/login">Sign in</Link> to save your cart and wishlist across devices.</p>}
        </div>
      </div>
      {similar.length > 0 && <section className="home-section"><div className="section-heading"><div><p className="eyebrow">Complete the collection</p><h2>Similar products</h2></div></div><div className="product-grid">{similar.map((item) => <ProductCard key={item.id} product={item} />)}</div></section>}
      <Toast message={toast?.message} tone={toast?.tone} onClose={() => setToast(null)} />
    </section>
  )
}
