import { Suspense, lazy, type ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { BackgroundGrid } from '@/components/layout/BackgroundGrid'
import { CursorFX } from '@/components/layout/CursorFX'
import { ScrollToHash } from '@/components/layout/ScrollToHash'
import { Loader } from '@/components/shared/Loader'
import { Home } from '@/public-site/pages/Home'
import { ServiceDetail } from '@/public-site/pages/ServiceDetail'

const AdminApp = lazy(() => import('@/admin/AdminApp'))

function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <CursorFX />
      <BackgroundGrid />
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Routes>
        <Route
          path="/"
          element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          }
        />
        <Route
          path="/servicos/:slug"
          element={
            <PublicLayout>
              <ServiceDetail />
            </PublicLayout>
          }
        />
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<Loader label="Carregando painel…" />}>
              <AdminApp />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
