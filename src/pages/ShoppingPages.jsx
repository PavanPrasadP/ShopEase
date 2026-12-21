import { useEffect, useState } from 'react'
import { ArrowRight, Heart, Minus, Plus, Trash2 } from 'lucide-react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { Badge, Button, EmptyState, Input, Rating, Spinner, Toast } from '../components/common/UI'

export function WishlistPage() {
  const { user } = useAuth()
  const { addItem } = useCart()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!user || !isSupabaseConfigured) {
      const ids = JSON.parse(localStorage.getItem('shopease-wishlist') || '[]')
      if (!ids.length) {
        setLoading(false)
        return
      }
      supabase?.from('products').select('*,category:categories(name)').in('id', ids)
        .then(({ data }) => setProducts(data || []))
        .finally(() => setLoading(false))
      return
    }
    supabase.from('wishlist').select('product:products(*,category:categories(name))').eq('user_id', user.id)
      .then(({ data, error }) => {
        if (error) setToast({ tone: 'danger', message: error.message })
        setProducts((data || []).map((row) => row.product).filter(Boolean))
      })
      .finally(() => setLoading(false))
  }, [user])

  async function remove(productId) {
    setProducts((current) => current.filter((product) => product.id !== productId))
    if (user && isSupabaseConfigured) {
      await supabase.from('wishlist').delete().eq('user_id', user.id).eq('product_id', productId)
    } else {
      const ids = JSON.parse(localStorage.getItem('shopease-wishlist') || '[]')
      localStorage.setItem('shopease-wishlist', JSON.stringify(ids.filter((id) => id !== productId)))
    }
  }

  async function moveToCart(product) {
    addItem(product)
    await remove(product.id)
  }

  if (loading) return <section className="page"><Spinner /></section>
  if (!products.length) return <section className="page"><EmptyState icon={<Heart />} title="Your wishlist is empty" description="Save products you want to revisit." action={<Link to="/products"><Button>Browse products</Button></Link>} /></section>

  return (
    <section className="page">
      <div className="catalogue-heading"><div><p className="eyebrow">Saved for later</p><h1>Your wishlist</h1></div><p>{products.length} items</p></div>
      <div className="wishlist-grid">{products.map((product) => (
        <article className="wishlist-card" key={product.id}>
          <Link to={`/products/${product.id}`}>{product.image_url ? <img src={product.image_url} alt={product.name} /> : <div className="product-image-placeholder">ShopEase</div>}</Link>
          <div><p className="product-category">{product.category?.name}</p><h2><Link to={`/products/${product.id}`}>{product.name}</Link></h2><Rating value={product.rating_avg || 0} count={product.rating_count || 0} /><div className="product-price"><strong>₹{Number(product.price).toLocaleString('en-IN')}</strong></div>
            <div className="wishlist-actions"><Button disabled={!product.stock} onClick={() => moveToCart(product)}>Move to cart</Button><button type="button" className="icon-button" onClick={() => remove(product.id)} aria-label={`Remove ${product.name}`}><Trash2 size={18} /></button></div>
          </div>
        </article>
      ))}</div>
      <Toast message={toast?.message} tone={toast?.tone} onClose={() => setToast(null)} />
    </section>
  )
}

export function CartPage() {
  const { items, updateQuantity, removeItem } = useCart()
  const subtotal = items.reduce((total, item) => total + Number(item.price) * item.quantity, 0)
  const delivery = items.length && subtotal < 499 ? 40 : 0
  const total = subtotal + delivery

  if (!items.length) return <section className="page"><EmptyState title="Your cart is empty" description="Browse the collection and add something you will enjoy." action={<Link to="/products"><Button>Start shopping</Button></Link>} /></section>

  return (
    <section className="page cart-page">
      <div className="catalogue-heading"><div><p className="eyebrow">Shopping basket</p><h1>Your cart</h1></div><p>{items.reduce((sum, item) => sum + item.quantity, 0)} items</p></div>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <Link to={`/products/${item.id}`}>{item.image_url ? <img src={item.image_url} alt={item.name} /> : <div className="product-image-placeholder">ShopEase</div>}</Link>
              <div className="cart-item-info"><p className="product-category">ShopEase selection</p><h2><Link to={`/products/${item.id}`}>{item.name}</Link></h2><strong>₹{Number(item.price).toLocaleString('en-IN')}</strong></div>
              <div className="cart-item-actions">
                <div className="quantity-selector"><button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity"><Minus /></button><span>{item.quantity}</span><button type="button" onClick={() => updateQuantity(item.id, Math.min(item.stock, item.quantity + 1))} aria-label="Increase quantity"><Plus /></button></div>
                <button type="button" className="remove-button" onClick={() => removeItem(item.id)}><Trash2 size={16} />Remove</button>
              </div>
              <strong className="cart-line-total">₹{(Number(item.price) * item.quantity).toLocaleString('en-IN')}</strong>
            </article>
          ))}
        </div>
        <aside className="order-summary"><h2>Order summary</h2><div><span>Subtotal</span><strong>₹{subtotal.toLocaleString('en-IN')}</strong></div><div><span>Delivery</span><strong>{delivery ? `₹${delivery}` : 'Free'}</strong></div><hr /><div className="summary-total"><span>Total</span><strong>₹{total.toLocaleString('en-IN')}</strong></div>{subtotal < 499 && <p>Add ₹{(499 - subtotal).toLocaleString('en-IN')} more for free delivery.</p>}<Link to="/checkout"><Button>Proceed to checkout <ArrowRight size={17} /></Button></Link></aside>
      </div>
    </section>
  )
}

export function CheckoutPage() {
  const { user, profile } = useAuth()
  const { items, setItems } = useCart()
  const navigate = useNavigate()
  const [values, setValues] = useState({
    name: profile?.full_name || user?.user_metadata?.full_name || '',
    email: user?.email || '',
    phone: profile?.phone || '',
    address: '',
    city: '',
    pin: '',
    payment: 'cod',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)

  if (!items.length) return <Navigate to="/cart" replace />

  function validate() {
    const next = {}
    if (!values.name.trim()) next.name = 'Enter the recipient name.'
    if (!/\S+@\S+\.\S+/.test(values.email)) next.email = 'Enter a valid email.'
    if (!/^\d{10}$/.test(values.phone)) next.phone = 'Enter a 10-digit phone number.'
    if (!values.address.trim()) next.address = 'Enter the street address.'
    if (!values.city.trim()) next.city = 'Enter the city.'
    if (!/^\d{6}$/.test(values.pin)) next.pin = 'Enter a 6-digit PIN code.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function placeOrder(event) {
    event.preventDefault()
    if (!validate()) return
    if (!isSupabaseConfigured || !user) {
      setToast({ tone: 'danger', message: 'Configure Supabase and sign in before placing an order.' })
      return
    }
    setSubmitting(true)
    const fullAddress = `${values.address.trim()}, ${values.city.trim()} - ${values.pin.trim()}`
    const payment = values.payment === 'cod' ? 'Cash on Delivery' : 'Pay Online (Demo)'
    const { data, error } = await supabase.rpc('place_order', {
      p_name: values.name.trim(),
      p_phone: values.phone.trim(),
      p_address: fullAddress,
      p_payment: payment,
    })
    setSubmitting(false)
    if (error) {
      setToast({ tone: 'danger', message: error.message })
      return
    }
    setItems([])
    navigate(`/orders/${data}`, { state: { confirmation: true } })
  }

  const subtotal = items.reduce((total, item) => total + Number(item.price) * item.quantity, 0)
  const delivery = subtotal < 499 ? 40 : 0

  return (
    <section className="page checkout-page">
      <div className="catalogue-heading"><div><p className="eyebrow">Secure checkout</p><h1>Delivery details</h1></div></div>
      <form className="checkout-layout" onSubmit={placeOrder}>
        <div className="checkout-form-card">
          <h2>Contact and delivery</h2>
          <div className="form-grid"><Input id="checkout-name" label="Full name" value={values.name} error={errors.name} onChange={(event) => setValues({ ...values, name: event.target.value })} /><Input id="checkout-email" label="Email" type="email" value={values.email} error={errors.email} onChange={(event) => setValues({ ...values, email: event.target.value })} /><Input id="checkout-phone" label="Phone" type="tel" value={values.phone} error={errors.phone} onChange={(event) => setValues({ ...values, phone: event.target.value })} /><div /><Input id="checkout-address" label="Street address" className="full-field" value={values.address} error={errors.address} onChange={(event) => setValues({ ...values, address: event.target.value })} /><Input id="checkout-city" label="City" value={values.city} error={errors.city} onChange={(event) => setValues({ ...values, city: event.target.value })} /><Input id="checkout-pin" label="PIN code" inputMode="numeric" value={values.pin} error={errors.pin} onChange={(event) => setValues({ ...values, pin: event.target.value })} /></div>
          <h2 className="payment-heading">Payment</h2>
          <label className="payment-option"><input type="radio" name="payment" value="cod" checked={values.payment === 'cod'} onChange={() => setValues({ ...values, payment: 'cod' })} /><div><strong>Cash on Delivery</strong><span>Pay when the order arrives.</span></div></label>
          <label className="payment-option"><input type="radio" name="payment" value="demo" checked={values.payment === 'demo'} onChange={() => setValues({ ...values, payment: 'demo' })} /><div><strong>Pay Online (Demo)</strong><span>Simulated demonstration only. No real payment will be processed.</span></div></label>
        </div>
        <aside className="order-summary"><h2>Payable amount</h2>{items.map((item) => <div key={item.id}><span>{item.name} × {item.quantity}</span><strong>₹{(Number(item.price) * item.quantity).toLocaleString('en-IN')}</strong></div>)}<hr /><div><span>Delivery</span><strong>{delivery ? `₹${delivery}` : 'Free'}</strong></div><div className="summary-total"><span>Total</span><strong>₹{(subtotal + delivery).toLocaleString('en-IN')}</strong></div><Button type="submit" disabled={submitting}>{submitting ? <Spinner /> : 'Confirm order'}</Button></aside>
      </form>
      <Toast message={toast?.message} tone={toast?.tone} onClose={() => setToast(null)} />
    </section>
  )
}

export function OrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user || !isSupabaseConfigured) return setLoading(false)
    supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false })
      .then(({ data, error: requestError }) => {
        setOrders(data || [])
        if (requestError) setError(requestError.message)
      }).finally(() => setLoading(false))
  }, [user])

  if (loading) return <section className="page"><Spinner /></section>
  if (error) return <section className="page"><EmptyState title="Could not load orders" description={error} /></section>
  if (!orders.length) return <section className="page"><EmptyState title="No orders yet" description="Your completed purchases will appear here." action={<Link to="/products"><Button>Shop now</Button></Link>} /></section>

  return (
    <section className="page"><div className="catalogue-heading"><div><p className="eyebrow">Purchase history</p><h1>Your orders</h1></div></div><div className="orders-list">{orders.map((order) => <Link className="order-card" key={order.id} to={`/orders/${order.id}`}><div><span>Order</span><strong>#SE-{order.id.slice(0, 8)    .toUpperCase()}</strong></div><div><span>Date</span><strong>{new Date(order.created_at).toLocaleDateString('en-IN')}</strong></div><div><span>Total</span><strong>₹{Number(order.total).toLocaleString('en-IN')}</strong></div><Badge tone={order.status === 'cancelled' ? 'danger' : 'success'}>{order.status}</Badge></Link>)}</div></section>
  )
}

export function OrderDetailsPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const [order, setOrder] = useState(null)
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user || !isSupabaseConfigured) return setLoading(false)
    Promise.all([
      supabase.from('orders').select('*').eq('id', id).eq('user_id', user.id).maybeSingle(),
      supabase.from('order_items').select('*').eq('order_id', id),
    ]).then(([orderResult, itemsResult]) => {
      setOrder(orderResult.data)
      setItems(itemsResult.data || [])
      if (orderResult.error) setError(orderResult.error.message)
    }).finally(() => setLoading(false))
  }, [id, user])

  if (loading) return <section className="page"><Spinner /></section>
  if (error || !order) return <section className="page"><EmptyState title="Order not found" description={error || 'You cannot view this order.'} /></section>
  const statuses = ['placed', 'processing', 'shipped', 'delivered']
  const cancelled = order.status === 'cancelled'

  return (
    <section className="page order-details-page">
      <div className="success-heading"><div className="success-mark">✓</div><div><p className="eyebrow">Order confirmed</p>      <h1>#SE-{order.id.slice(0, 8).toUpperCase()}</h1></div></div>
      <div className="order-detail-grid"><div><h2>Items</h2>{items.map((item) => <div className="order-item" key={item.id}><div><strong>{item.product_name}</strong><span>Quantity: {item.quantity}</span></div><strong>₹{(Number(item.unit_price) * item.quantity).toLocaleString('en-IN')}</strong></div>)}</div><aside className="order-summary"><h2>Shipping</h2><p>{order.shipping_name}<br />{order.shipping_phone}<br />{order.shipping_address}</p><hr /><p><strong>Payment:</strong> {order.payment_method}</p><div className="summary-total"><span>Total</span><strong>₹{Number(order.total).toLocaleString('en-IN')}</strong></div></aside></div>
      {cancelled ? <Badge tone="danger">Cancelled</Badge> : <ol className="status-timeline">{statuses.map((status, index) => { const current = statuses.indexOf(order.status); return <li key={status} className={index <= current ? 'complete' : ''}><span>{index + 1}</span><strong>{status}</strong></li> })}</ol>}
    </section>
  )
}
