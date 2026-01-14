import { Routes, Route, Navigate } from 'react-router-dom'

import PublicMain from './PublicMain'

import AdminLogin from './admin/Login'
import Dashboard from './admin/Dashboard'
import AddProduct from './admin/AddProduct'
import Products from './admin/Products'
import Users from './admin/Users'

import RequireAdmin from './components/RequireAdmin'

export default function RoutesConfig() {
  return (
    <Routes>
      {/* ===== PUBLIC ===== */}
      <Route path="/" element={<PublicMain />} />

      {/* ===== ADMIN LOGIN ===== */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* ===== ADMIN (admins only) ===== */}
      <Route element={<RequireAdmin />}>
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/products" element={<Products />} />
        <Route path="/admin/add-product" element={<AddProduct />} />
        <Route path="/admin/users" element={<Users />} />

        {/* Redirect /admin → /admin/dashboard */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
      </Route>
    </Routes>
  )
}
