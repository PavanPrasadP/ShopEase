import { Heart, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { isSupabaseConfigured, supabase } from '../../lib/supabase'
import { Badge, Button, Rating } from '../../components/common/UI'
import { useState } from 'react'

export default function ProductCard({ product, onWishlist }) {
  const { addItem } = useCart()
  const { user } = useAuth()
  const [wishlisted, setWishlisted] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('shopease-wishlist') || '[]')
    return saved.includes(product.id)
  })
  const mrp = Number(product.mrp || 0)
  const price = Number(product.price || 0)
  const discount = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0

  async function toggleWishlist() {
    const saved = JSON.parse(localStorage.getItem('shopease-wishlist') || '[]')
    const next = saved.includes(product.id)
      ? saved.filter((id) => id !== product.id)
      : [...saved, product.id]
    localStorage.setItem('shopease-wishlist', JSON.stringify(next))
    setWishlisted(next.includes(product.id))
    if (user && isSupabaseConfigured) {
      if (next.includes(product.id)) {
        await supabase.from('wishlist').upsert({ user_id: user.id, product_id: product.id }, { onConflict: 'user_id,product_id' })
      } else {
        await supabase.from('wishlist').delete().eq('user_id', user.id).eq('product_id', product.id)
      }
    }
    onWishlist?.(product)
  }

  return (
    <article className="product-card reveal">
      <div className="product-image-wrap">
        <Link to={`/products/${product.id}`} aria-label={`View ${product.name}`}>
          {product.image_url
            ? <img src={product.image_url} alt={product.name} loading="lazy" />
            : <div className="product-image-placeholder">ShopEase</div>}
        </Link>
        <button type="button" className={`wishlist-button ${wishlisted ? 'active' : ''}`} onClick={toggleWishlist} aria-label={`${wishlisted ? 'Remove' : 'Add'} ${product.name} ${wishlisted ? 'from' : 'to'} wishlist`}><Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} /></button>
        {discount > 0 && <Badge tone="danger">{discount}% off</Badge>}
      </div>
      <div className="product-card-body">
        <p className="product-category">{product.category?.name || 'ShopEase selection'}</p>
        <h3><Link to={`/products/${product.id}`}>{product.name}</Link></h3>
        <Rating value={product.rating_avg || 0} count={product.rating_count || 0} />
        <div className="product-price"><strong>₹{price.toLocaleString('en-IN')}</strong>{mrp > price && <del>₹{mrp.toLocaleString('en-IN')}</del>}</div>
        {product.stock <= 5 && product.stock > 0 && <p className="stock-note">Only {product.stock} left</p>}
        {product.stock === 0 ? <Badge tone="neutral">Out of stock</Badge> : (
          <Button className="add-cart-button" onClick={() => addItem(product, 1)}><ShoppingCart size={16} />Add to cart</Button>
        )}
      </div>
    </article>
  )
}
