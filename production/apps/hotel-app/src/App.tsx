import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import type { ReactNode } from 'react'
import { AuthProvider, useAuth } from './auth/AuthContext'
import { canAccessApp, canUseAction, type Action } from './auth/access'
import { LockedScreen } from './auth/LockedScreen'
import { LoginPage } from './auth/LoginPage'
import { AppShell } from './shell/AppShell'
import { SectionPage } from './pages/SectionPage'
import { appConfig } from './config/app'

function RequireAuth({ children }: { children: ReactNode }) {
  const { session, isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (!canAccessApp(session)) return <LockedScreen />
  return <>{children}</>
}

function RequireAccess({ action, children }: { action: Action; children: ReactNode }) {
  const { session } = useAuth()
  return canUseAction(session, action) ? <>{children}</> : <LockedScreen />
}

function Router() {
  const { session, isAuthenticated } = useAuth()
  const allowed = isAuthenticated && canAccessApp(session)

  return (
    <Routes>
      <Route
        path="/login"
        element={allowed ? <Navigate to="/" replace /> : <LoginPage />}
      />
      <Route
        element={
          <RequireAuth>
            <AppShell />
          </RequireAuth>
        }
      >
        {appConfig.nav.map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={
              <RequireAccess action={item.access ?? 'view'}>
                <SectionPage item={item} />
              </RequireAccess>
            }
          />
        ))}
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Router />
      </AuthProvider>
    </BrowserRouter>
  )
}
