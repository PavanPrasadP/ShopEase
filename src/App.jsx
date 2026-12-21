import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import StoreLayout from './components/layout/StoreLayout'
import AdminLayout from './components/layout/AdminLayout'
import { ProtectedRoute, AdminRoute } from './routes/RouteGuards'
import { NotFoundPage } from './pages/SharedPages'
import { LoginPage, RegisterPage, ProfilePage } from './pages/AuthPages'
import { HomePage, ProductCataloguePage, ProductDetailsPage } from './pages/StorefrontPages'
import { WishlistPage, CartPage, CheckoutPage, OrdersPage, OrderDetailsPage } from './pages/ShoppingPages'
import { AdminDashboardPage, AdminProductsPage, AdminInventoryPage, AdminOrdersPage, AdminCustomersPage, AdminAnalyticsPage } from './pages/AdminPages'
import ErrorBoundary from './components/common/ErrorBoundary'
import BackToTop from './components/common/BackToTop'
import useReveal from './hooks/useReveal'


export default function App() {
  useReveal()
  return (
    <ErrorBoundary>
    <AuthProvider>
      <CartProvider>
        <Routes>
          <Route element={<StoreLayout />}>
            <Route index element={<HomePage />} />
            <Route path="products" element={<ProductCataloguePage />} />
            <Route path="products/:id" element={<ProductDetailsPage />} />
            <Route path="wishlist" element={<ProtectedRoute><WishlistPage /></ProtectedRoute>} />
            <Route path="cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
            <Route path="checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
            <Route path="orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
            <Route path="orders/:id" element={<ProtectedRoute><OrderDetailsPage /></ProtectedRoute>} />
            <Route path="profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
          </Route>
          <Route path="admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="inventory" element={<AdminInventoryPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="customers" element={<AdminCustomersPage />} />
            <Route path="analytics" element={<AdminAnalyticsPage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <BackToTop />
      </CartProvider>
    </AuthProvider>
    </ErrorBoundary>
  )
}
