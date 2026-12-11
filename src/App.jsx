import * as React from "react"
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom"
import NavBar from "./components/nav-bar"
import { AuthPage } from "./components/auth/auth-page"
import { Button } from "@/components/ui/button"
import { AuthProvider, useAuth } from "@/lib/auth"
import { HomePage } from "./components/home/home-page"
import { StrategyPage } from "./components/strategy/strategy-page"
import { CollectionPage } from "./components/collection/collection-page"
import { PublicStrategiesPage } from "./components/home/public-strategies-page"
import { UserDashboardPage } from "./components/users/user-dashboard-page"
import { Footer } from "./components/footer"

function ScrollToTop() {
  const { pathname } = useLocation()
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function StrategyRoute({ user }) {
  const { strategyId } = useParams()
  const navigate = useNavigate()
  return (
    <StrategyPage
      user={user}
      strategyId={strategyId}
      onBack={() => navigate("/")}
      onOpenCollection={(id) =>
        navigate(`/strategies/${strategyId}/collections/${id}`)
      }
      onOpenStrategy={(id) => navigate(`/strategies/${id}`)}
      onRequireLogin={() => navigate("/login")}
    />
  )
}

function CollectionRoute() {
  const { strategyId, collectionId } = useParams()
  const navigate = useNavigate()
  return (
    <CollectionPage
      strategyId={strategyId}
      collectionId={collectionId}
      onBack={() => navigate(`/strategies/${strategyId}`)}
    />
  )
}

function PrivateRoute({ user, children }) {
  if (!user) return <Navigate to="/login" replace />
  return children
}

function Content() {
  const { user, loading, login, register, logout } = useAuth()
  const navigate = useNavigate()

  if (loading)
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-muted border-t-primary" />
        <span className="text-sm text-muted-foreground">Loading…</span>
      </div>
    </div>
  )

  return (
    <>
      <ScrollToTop />
      <NavBar
        isAuthenticated={!!user}
        onHome={() => navigate("/")}
        onUsers={() => navigate("/users")}
        onPublicStrategies={() => navigate("/public")}
        onLogin={() => navigate("/login")}
        onLogout={() => {
          logout()
          navigate("/")
        }}
      />

    <div className="min-h-screen">
      <Routes className="flex-1">
        <Route
          path="/public"
          element={
            <PublicStrategiesPage
              isAuthenticated={!!user}
              onOpenStrategy={(id) => navigate(`/strategies/${id}`)}
              onRequireLogin={() => navigate("/login")}
            />
          }
        />

        <Route
          path="/login"
          element={
            user ? (
              <Navigate to="/" replace />
            ) : (
              <AuthPage onLogin={login} onRegister={register} />
            )
          }
        />

        <Route
          path="/"
          element={
            <PrivateRoute user={user}>
              <HomePage
                user={user}
                onOpenStrategy={(id) => navigate(`/strategies/${id}`)}
              />
            </PrivateRoute>
          }
        />

        <Route
          path="/strategies/:strategyId"
          element={<StrategyRoute user={user} />}
        />

        <Route
          path="/strategies/:strategyId/collections/:collectionId"
          element={
            <PrivateRoute user={user}>
              <CollectionRoute />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />

        <Route
          path="/users"
          element={
            <PrivateRoute user={user}>
              {user && user.role === 'admin' && <UserDashboardPage currentUser={user} />}
            </PrivateRoute>
          }
/>
      </Routes>

      </div>
      

      <Footer
        isAuthenticated={!!user}
        onLogout={() => {
          logout()
          navigate("/")
        }}
      />
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Content />
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App