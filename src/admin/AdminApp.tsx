import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from '@/admin/context/AuthContext'
import { ProtectedRoute } from '@/admin/layout/ProtectedRoute'
import { AdminLayout } from '@/admin/layout/AdminLayout'
import { Login } from '@/admin/pages/Login'
import { Dashboard } from '@/admin/pages/Dashboard'
import { ServicesList } from '@/admin/pages/services/ServicesList'
import { ServiceEditor } from '@/admin/pages/services/ServiceEditor'
import { ProjectsList } from '@/admin/pages/portfolio/ProjectsList'
import { ProjectEditor } from '@/admin/pages/portfolio/ProjectEditor'
import { TestimonialsList } from '@/admin/pages/testimonials/TestimonialsList'
import { TestimonialEditor } from '@/admin/pages/testimonials/TestimonialEditor'
import { OrdersList } from '@/admin/pages/orders/OrdersList'
import { OrderDetail } from '@/admin/pages/orders/OrderDetail'
import { SiteContentEditor } from '@/admin/pages/content/SiteContentEditor'

export default function AdminApp() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route
          path="*"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Routes>
                  <Route index element={<Dashboard />} />
                  <Route path="pedidos" element={<OrdersList />} />
                  <Route path="pedidos/:id" element={<OrderDetail />} />
                  <Route path="servicos" element={<ServicesList />} />
                  <Route path="servicos/:id" element={<ServiceEditor />} />
                  <Route path="portfolio" element={<ProjectsList />} />
                  <Route path="portfolio/:id" element={<ProjectEditor />} />
                  <Route path="depoimentos" element={<TestimonialsList />} />
                  <Route path="depoimentos/:id" element={<TestimonialEditor />} />
                  <Route path="conteudo" element={<SiteContentEditor />} />
                </Routes>
              </AdminLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  )
}
