import { NavLink, Outlet } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { BarChart3, LayoutDashboard, Package, ShoppingBag, Users, Warehouse, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const links = [
  ['Dashboard', '/admin', LayoutDashboard],
  ['Products', '/admin/products', Package],
  ['Inventory', '/admin/inventory', Warehouse],
  ['Orders', '/admin/orders', ShoppingBag],
  ['Customers', '/admin/customers', Users],
  ['Analytics', '/admin/analytics', BarChart3],
]

export default function AdminLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()

  async function signOut() {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <NavLink className="brand" to="/">Shop<span>E</span>ase</NavLink>
        <nav aria-label="Admin navigation">
          {links.map(([label, to, Icon]) => (
            <NavLink end={to === '/admin'} to={to} key={to}><Icon size={19} /><span>{label}</span></NavLink>
          ))}
        </nav>
        <button className="sidebar-logout" type="button" onClick={signOut}><LogOut size={19} />Logout</button>
      </aside>
      <main className="admin-main"><Outlet /></main>
    </div>
  )
}
