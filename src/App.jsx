import * as React from "react"
import NavBar from "./components/nav-bar"
import { AuthPage } from "./components/auth/auth-page"
import { Button } from "@/components/ui/button"
import { AuthProvider, useAuth } from "@/lib/auth"
import { HomePage } from "./components/home/home-page"
import { StrategyPage } from "./components/strategy/strategy-page"
import { CollectionPage } from "./components/collection/collection-page"

function Content() {
  const { user, loading, login, register, logout } = useAuth()
  const [route, setRoute] = React.useState({ name: "home" })

  if (loading) return null
  if (!user) return <AuthPage onLogin={login} onRegister={register} />

  function navigate(next) {
    setRoute(next)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <NavBar
        onHome={() => navigate({ name: "home" })}
        onPublicStrategies={() => navigate({ name: "public" })}
      />

      {route.name === "home" ? (
        <HomePage
          user={user}
          onOpenStrategy={(id) => navigate({ name: "strategy", strategyId: id })}
        />
      ) : null}

      {route.name === "strategy" ? (
        <StrategyPage
          user={user}
          strategyId={route.strategyId}
          onBack={() => navigate({ name: "home" })}
          onOpenCollection={(id) =>
            navigate({
              name: "collection",
              strategyId: route.strategyId,
              collectionId: id,
            })
          }
        />
      ) : null}

      {route.name === "collection" ? (
        <CollectionPage
          strategyId={route.strategyId}
          collectionId={route.collectionId}
          onBack={() =>
            navigate({ name: "strategy", strategyId: route.strategyId })
          }
        />
      ) : null}

      {route.name === "public" ? (
        <main className="mx-auto max-w-7xl px-4 py-24 text-center text-muted-foreground">
          Public strategies coming soon.
        </main>
      ) : null}

      <Button
        variant="ghost"
        size="sm"
        onClick={logout}
        className="fixed bottom-4 right-4"
      >
        Log out
      </Button>
    </>
  )
}

function App() {
  return (
    <AuthProvider>
      <Content />
    </AuthProvider>
  )
}

export default App