import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Heart, Search, ShoppingCart, UserRound } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { isSupabaseConfigured, supabase } from '../../lib/supabase'

export default function StoreLayout() {
  const { itemCount } = useCart()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [categories, setCategories] = useState([])
  const [category, setCategory] = useState('')
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    let previousY = window.scrollY
    const update = () => {
      const currentY = window.scrollY
      setCompact(currentY > 140 && currentY > previousY)
      previousY = currentY
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    if (!isSupabaseConfigured) return
    supabase.from('categories').select('id,name,slug').order('name')
      .then(({ data }) => setCategories(data || []))
  }, [])

  function submitSearch(event) {
    event.preventDefault()
    const params = new URLSearchParams()
    if (search.trim()) params.set('search', search.trim())
    if (category) params.set('category', category)
    navigate(`/products${params.size ? `?${params}` : ''}`)
  }

  return (
    <div className="store-shell">
      <div className="utility-bar">Free delivery on orders above ₹499</div>
      <header className={`store-header ${compact ? 'is-compact' : ''}`}>
        <div className="header-inner">
          <NavLink className="brand" to="/">Shop<span>E</span>ase</NavLink>
          <form className="header-search" onSubmit={submitSearch}>
            <Search size={18} aria-hidden="true" />
            <input type="search" aria-label="Search products" placeholder="Search products" value={search} onChange={(event) => setSearch(event.target.value)} />
            <select aria-label="Category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">All categories</option>
              {categories.map((item) => <option key={item.id} value={item.slug}>{item.name}</option>)}
            </select>
          </form>
          <nav className="header-actions" aria-label="Customer navigation">
            <NavLink to="/profile" aria-label="Account"><UserRound size={21} /><span>Account</span></NavLink>
            <NavLink to="/wishlist" aria-label="Wishlist"><Heart size={21} /><span>Wishlist</span></NavLink>
            <NavLink className="cart-link" to="/cart" aria-label={`Cart with ${itemCount} items`}><ShoppingCart size={21} /><span>Cart</span>{itemCount > 0 && <b>{itemCount}</b>}</NavLink>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="store-footer">
        <div><span className="brand">ShopEase</span><p>Thoughtfully selected essentials for everyday living.</p></div>
        <div><strong>Shop</strong><NavLink to="/products">All products</NavLink><NavLink to="/wishlist">Wishlist</NavLink></div>
        <div><strong>Account</strong><NavLink to="/orders">Your orders</NavLink><NavLink to="/profile">Profile</NavLink></div>
      </footer>
    </div>
  )
}
