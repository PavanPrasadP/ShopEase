import { useEffect, useState } from 'react'
import { Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { isSupabaseConfigured, supabase } from '../lib/supabase'
import { Badge, Button, EmptyState, Input, Modal, Select, Skeleton, Toast } from '../components/common/UI'

const emptyProduct = { sku:'', name:'', description:'', price:'', mrp:'', category_id:'', image_url:'', stock:'', is_active:true }

async function fetchAdminData(table, select = '*', extra) {
  if (!isSupabaseConfigured) return { data: [], error: null }
  let query = supabase.from(table).select(select)
  if (extra) query = extra(query)
  return query
}

export function AdminDashboardPage() {
  const [stats, setStats] = useState({ sales:0, orders:0, customers:0, lowStock:0 })
  const [sales, setSales] = useState([])
  const [recent, setRecent] = useState([])
  const [lowStock, setLowStock] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseConfigured) return setLoading(false)
    Promise.all([
      supabase.from('orders').select('id,total,status'),
      supabase.from('profiles').select('id').eq('role','customer'),
      supabase.from('products').select('id,name,stock,price').lt('stock',10).order('stock'),
      supabase.from('sales_by_day').select('*').limit(30),
      supabase.from('orders').select('*').order('created_at',{ascending:false}).limit(5),
    ]).then(([orders,customers,stock,salesResult,recentResult]) => {
      const orderRows = orders.data || []
      setStats({ sales:orderRows.filter(o=>o.status!=='cancelled').reduce((sum,o)=>sum+Number(o.total),0), orders:orderRows.length, customers:(customers.data||[]).length, lowStock:(stock.data||[]).length })
      setLowStock(stock.data || [])
      setSales((salesResult.data || []).reverse())
      setRecent(recentResult.data || [])
    }).finally(() => setLoading(false))
  }, [])

  return (
    <section>
      <div className="admin-heading"><div><p>Operations overview</p><h1>Dashboard</h1></div></div>
      {loading ? <div className="kpi-grid">{[1,2,3,4].map(i=> <Skeleton key={i} className="kpi-skeleton" />)}</div> : <div className="kpi-grid"><Kpi label="Total sales" value={`₹${stats.sales.toLocaleString('en-IN')}`} /><Kpi label="Total orders" value={stats.orders} /><Kpi label="Customers" value={stats.customers} /><Kpi label="Low stock" value={stats.lowStock} tone="warning" /></div>}
      <div className="admin-grid"><article className="admin-panel"><h2>Sales trend</h2><div className="chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={sales}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="day" /><YAxis /><Tooltip /><Line type="monotone" dataKey="revenue" stroke="#2C5F5D" strokeWidth={3} /></LineChart></ResponsiveContainer></div></article><article className="admin-panel"><h2>Recent orders</h2>{recent.map(order=><div className="recent-row" key={order.id}><div><strong>      #SE-{order.id.slice(0,8).toUpperCase()}</strong><span>{new Date(order.created_at).toLocaleDateString('en-IN')}</span></div><Badge tone={order.status==='cancelled'?'danger':'success'}>{order.status}</Badge></div>)}</article></div>
      {lowStock.length>0 && <article className="admin-panel low-stock-panel"><h2>Low-stock products</h2>{lowStock.map(product=><div className="low-stock-row" key={product.id}><span>{product.name}</span><Badge tone="danger">{product.stock} left</Badge></div>)}</article>}
    </section>
  )
}

function Kpi({label,value,tone}) {
  return <article className={`kpi-card ${tone?`kpi-${tone}`:''}`}><span>{label}</span><strong>{value}</strong></article>
}

export function AdminProductsPage() {
  const [products,setProducts]=useState([])
  const [categories,setCategories]=useState([])
  const [search,setSearch]=useState('')
  const [loading,setLoading]=useState(true)
  const [modal,setModal]=useState(false)
  const [form,setForm]=useState(emptyProduct)
  const [editing,setEditing]=useState(null)
  const [toast,setToast]=useState(null)

  async function load() {
    setLoading(true)
    const [productResult,categoryResult]=await Promise.all([
      fetchAdminData('products','*,category:categories(id,name)',query=>query.order('created_at',{ascending:false})),
      fetchAdminData('categories','*',query=>query.order('name')),
    ])
    setProducts(productResult.data||[])
    setCategories(categoryResult.data||[])
    setLoading(false)
  }
  useEffect(()=>{ load() },[])

  function open(product) {
    setEditing(product?.id||null)
    setForm(product?{sku:product.sku,name:product.name,description:product.description||'',price:product.price,mrp:product.mrp,category_id:product.category_id||'',image_url:product.image_url||'',stock:product.stock,is_active:product.is_active}:emptyProduct)
    setModal(true)
  }

  async function save(event) {
    event.preventDefault()
    const payload={...form,price:Number(form.price),mrp:Number(form.mrp),stock:Number(form.stock),category_id:form.category_id||null}
    const request=editing
      ? supabase.from('products').update(payload).eq('id',editing)
      : supabase.from('products').insert(payload)
    const {error}=await request
    if(error) return setToast({tone:'danger',message:error.message})
    setToast({tone:'success',message:editing?'Product updated.':'Product created.'})
    setModal(false)
    load()
  }

  async function remove(product) {
    if(!window.confirm(`Delete ${product.name}?`)) return
    const {error}=await supabase.from('products').delete().eq('id',product.id)
    if(error) return setToast({tone:'danger',message:error.message})
    setToast({tone:'success',message:'Product deleted.'})
    load()
  }

  const filtered=products.filter(product=>product.name.toLowerCase().includes(search.toLowerCase())||product.sku.toLowerCase().includes(search.toLowerCase()))
  return (
    <section>
      <div className="admin-heading"><div><p>Catalogue</p><h1>Products</h1></div><Button onClick={()=>open()}><Plus size={17}/>Add product</Button></div>
      <div className="admin-toolbar"><div className="admin-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products or SKU"/></div></div>
      {loading?<Skeleton className="table-skeleton"/>:filtered.length?<div className="table-wrap"><table><thead><tr><th>Product</th><th>SKU</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th></th></tr></thead><tbody>{filtered.map(product=><tr key={product.id}><td><strong>{product.name}</strong></td><td>{product.sku}</td><td>{product.category?.name||'-'}</td><td>₹{Number(product.price).toLocaleString('en-IN')}</td><td><Badge tone={product.stock<10?'danger':'success'}>{product.stock}</Badge></td><td><Badge tone={product.is_active?'success':'neutral'}>{product.is_active?'Active':'Inactive'}</Badge></td><td><div className="table-actions"><button onClick={()=>open(product)} aria-label={`Edit ${product.name}`}><Pencil size={16}/></button><button onClick={()=>remove(product)} aria-label={`Delete ${product.name}`}><Trash2 size={16}/></button></div></td></tr>)}</tbody></table></div>:<EmptyState title="No products found"/>}
      <Modal open={modal} title={editing?'Edit product':'Add product'} onClose={()=>setModal(false)}><form className="admin-form" onSubmit={save}><div className="form-grid"><Input id="sku" label="SKU" value={form.sku} onChange={e=>setForm({...form,sku:e.target.value})}/><Input id="product-name" label="Product name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/><Select id="category" label="Category" value={form.category_id} onChange={e=>setForm({...form,category_id:e.target.value})}><option value="">Select category</option>{categories.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</Select><Input id="price" label="Selling price" type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/><Input id="mrp" label="MRP" type="number" value={form.mrp} onChange={e=>setForm({...form,mrp:e.target.value})}/><Input id="stock" label="Stock" type="number" value={form.stock} onChange={e=>setForm({...form,stock:e.target.value})}/><Input id="image-url" label="Image URL" className="full-field" value={form.image_url} onChange={e=>setForm({...form,image_url:e.target.value})}/><label className="check-filter full-field"><input type="checkbox" checked={form.is_active} onChange={e=>setForm({...form,is_active:e.target.checked})}/>Active</label><label className="full-field field"><span>Description</span><textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label></div><Button type="submit">Save product</Button></form></Modal>
      <Toast message={toast?.message} tone={toast?.tone} onClose={()=>setToast(null)}/>
    </section>
  )
}

export function AdminInventoryPage() {
  const [products,setProducts]=useState([])
  const [lowOnly,setLowOnly]=useState(false)
  const [loading,setLoading]=useState(true)
  const [toast,setToast]=useState(null)
  useEffect(()=>{ supabase.from('products').select('*').order('stock').then(({data,error})=>{if(error)setToast({tone:'danger',message:error.message});setProducts(data||[])}).finally(()=>setLoading(false)) },[])
  async function updateStock(product,stock) {
    const value=Math.max(0,Number(stock))
    const {error}=await supabase.from('products').update({stock:value}).eq('id',product.id)
    if(error)setToast({tone:'danger',message:error.message})
    else {setProducts(current=>current.map(item=>item.id===product.id?{...item,stock:value}:item));setToast({tone:'success',message:'Stock updated.'})}
  }
  const filtered=lowOnly?products.filter(p=>p.stock<10):products
  return <section><div className="admin-heading"><div><p>Stock control</p><h1>Inventory</h1></div><label className="check-filter"><input type="checkbox" checked={lowOnly} onChange={e=>setLowOnly(e.target.checked)}/>Low-stock only</label></div>{loading?<Skeleton className="table-skeleton"/>:<div className="table-wrap"><table><thead><tr><th>SKU</th><th>Product</th><th>Stock</th><th>Price</th><th>Status</th><th>Edit stock</th></tr></thead><tbody>{filtered.map(product=><tr key={product.id}><td>{product.sku}</td><td><strong>{product.name}</strong></td><td>{product.stock}</td><td>₹{Number(product.price).toLocaleString('en-IN')}</td><td><Badge tone={product.stock===0?'danger':product.stock<10?'warning':'success'}>{product.stock===0?'Out of stock':product.stock<10?'Low stock':'Available'}</Badge></td><td><div className="stock-input"><input type="number" min="0" defaultValue={product.stock} onBlur={e=>updateStock(product,e.target.value)}/></div></td></tr>)}</tbody></table></div>}<Toast message={toast?.message} tone={toast?.tone} onClose={()=>setToast(null)}/></section>
}

export function AdminOrdersPage() {
  const [orders,setOrders]=useState([])
  const [search,setSearch]=useState('')
  const [status,setStatus]=useState('')
  const [toast,setToast]=useState(null)
  useEffect(()=>{ supabase.from('orders').select('*,customer:profiles(full_name,phone)').order('created_at',{ascending:false}).then(({data,error})=>{if(error)setToast({tone:'danger',message:error.message});setOrders(data||[])}) },[])
  async function updateStatus(order,nextStatus) {
    const {error}=await supabase.from('orders').update({status:nextStatus}).eq('id',order.id)
    if(error)setToast({tone:'danger',message:error.message})
    else {setOrders(current=>current.map(item=>item.id===order.id?{...item,status:nextStatus}:item));setToast({tone:'success',message:'Order status updated.'})}
  }
  const normalizedSearch=search.toLowerCase()
  const filtered=orders.filter(order=>(!status||order.status===status)&&(!search||order.id.includes(search)||order.shipping_name?.toLowerCase().includes(normalizedSearch)))
  return <section><div className="admin-heading"><div><p>Fulfilment</p><h1>Orders</h1></div></div><div className="admin-toolbar"><div className="admin-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search order or name"/></div><Select value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option>{['placed','processing','shipped','delivered','cancelled'].map(value=><option key={value} value={value}>{value}</option>)}</Select></div><div className="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead><tbody>{filtered.map(order=><tr key={order.id}>  <td><strong>#SE-{order.id.slice(0,8).toUpperCase()}</strong></td><td>{order.shipping_name}</td><td>{new Date(order.created_at).toLocaleDateString('en-IN')}</td><td>₹{Number(order.total).toLocaleString('en-IN')}</td><td><Select value={order.status} onChange={e=>updateStatus(order,e.target.value)}>{['placed','processing','shipped','delivered','cancelled'].map(value=><option key={value} value={value}>{value}</option>)}</Select></td></tr>)}</tbody></table></div><Toast message={toast?.message} tone={toast?.tone} onClose={()=>setToast(null)}/></section>
}

export function AdminCustomersPage() {
  const [customers,setCustomers]=useState([])
  useEffect(()=>{ if(!isSupabaseConfigured)return; Promise.all([supabase.from('profiles').select('*').eq('role','customer'),supabase.from('orders').select('user_id,total')]).then(([profiles,orders])=>{const totals={};(orders.data||[]).forEach(order=>{totals[order.user_id]=(totals[order.user_id]||{count:0,total:0});totals[order.user_id].count++;totals[order.user_id].total+=Number(order.total)});setCustomers((profiles.data||[]).map(profile=>({...profile,...totals[profile.id]})))})},[])
  return <section><div className="admin-heading"><div><p>Customer directory</p><h1>Customers</h1></div></div><div className="table-wrap"><table><thead><tr><th>Customer</th><th>Email</th><th>Phone</th><th>Registered</th><th>Orders</th><th>Spent</th></tr></thead><tbody>  {customers.map(customer=><tr key={customer.id}><td><strong>{customer.full_name||'Customer'}</strong></td><td>{customer.email||'-'}</td><td>{customer.phone||'-'}</td><td>{new Date(customer.created_at).toLocaleDateString('en-IN')}</td><td>{customer.count||0}</td><td>₹{(customer.total||0).toLocaleString('en-IN')}</td></tr>)}</tbody></table></div></section>
}

export function AdminAnalyticsPage() {
  const [sales,setSales]=useState([])
  const [statusData,setStatusData]=useState([])
  const [topProducts,setTopProducts]=useState([])
  useEffect(()=>{ if(!isSupabaseConfigured)return; Promise.all([supabase.from('sales_by_day').select('*').order('day',{ascending:true}).limit(30),supabase.from('orders').select('status'),supabase.from('order_items').select('product_name,quantity,unit_price')]).then(([salesResult,statusResult,itemResult])=>{setSales(salesResult.data||[]);const counts={};(statusResult.data||[]).forEach(order=>counts[order.status]=(counts[order.status]||0)+1);setStatusData(Object.entries(counts).map(([name,value])=>({name,value})));const products={};(itemResult.data||[]).forEach(item=>products[item.product_name]=(products[item.product_name]||0)+item.quantity);setTopProducts(Object.entries(products).map(([name,quantity])=>({name,quantity})).sort((a,b)=>b.quantity-a.quantity).slice(0,6))})},[])
  const revenue=(sales||[]).reduce((sum,row)=>sum+Number(row.revenue||0),0)
  const colors=['#2C5F5D','#D98E32','#4F7A56','#B7791F','#B04A3C']
  return <section><div className="admin-heading"><div><p>Performance</p><h1>Analytics</h1></div></div><div className="kpi-grid"><Kpi label="Revenue" value={`₹${revenue.toLocaleString('en-IN')}`} /><Kpi label="Days tracked" value={sales.length}/></div><div className="admin-grid"><article className="admin-panel"><h2>Revenue by day</h2><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={sales}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="day"/><YAxis/><Tooltip/><Bar dataKey="revenue" fill="#2C5F5D" radius={[4,4,0,0]}/></BarChart></ResponsiveContainer></div></article><article className="admin-panel"><h2>Orders by status</h2><div className="chart"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={statusData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>{statusData.map((_,index)=><Cell key={index} fill={colors[index%colors.length]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div></article></div><article className="admin-panel"><h2>Top-selling products</h2><div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={topProducts} layout="vertical"><CartesianGrid strokeDasharray="3 3"/><XAxis type="number"/><YAxis type="category" dataKey="name" width={120}/><Tooltip/><Bar dataKey="quantity" fill="#D98E32"/></BarChart></ResponsiveContainer></div></article></section>
}
