import * as React from "react"
import { EyeOff, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import {
  usePublicStrategies,
  useCopyStrategy,
  useUnpublishStrategy,
} from "@/lib/hooks/use-strategies"
import { FilterBar, useFilter } from "@/components/filter-bar"

export function PublicStrategiesPage({
  isAuthenticated,
  onOpenStrategy,
  onRequireLogin,
}) {
  const { user } = useAuth()
  const isAdmin = isAuthenticated && user?.role === "admin"

  const filter = useFilter()
  const { strategies, isLoading, error } = usePublicStrategies(filter)
  const copyStrategy = useCopyStrategy()
  const unpublishStrategy = useUnpublishStrategy()

  const [copyingId, setCopyingId] = React.useState(null)
  const [unpublishingId, setUnpublishingId] = React.useState(null)
  const [actionError, setActionError] = React.useState(null)

  const handleCopy = async (id) => {
    if (!isAuthenticated) return onRequireLogin()
    setActionError(null)
    setCopyingId(id)
    try {
      const created = await copyStrategy(id)
      onOpenStrategy(created.id)
    } catch (e) {
      setActionError(e?.message ?? "Failed to copy strategy.")
    } finally {
      setCopyingId(null)
    }
  }

  const handleUnpublish = async (strategy) => {
    if (!isAdmin) return
    if (!window.confirm(`Unpublish "${strategy.name}"? It will no longer be listed publicly.`)) return
    setActionError(null)
    setUnpublishingId(strategy.id)
    try {
      // The hook revalidates every /strategies key, so the card drops out of the list.
      await unpublishStrategy(strategy.id)
    } catch (e) {
      setActionError(e?.message ?? "Failed to unpublish strategy.")
    } finally {
      setUnpublishingId(null)
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Public Strategies</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Browse strategies shared by the community. Log in to copy one to your account.
        </p>
      </div>

      <FilterBar filter={filter} count={strategies.length} />

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}
      {error && (
        <p className="text-sm text-destructive">
          {error?.message ?? "Failed to load public strategies."}
        </p>
      )}
      {actionError && <p className="text-sm text-destructive">{actionError}</p>}
      {!isLoading && !error && strategies.length === 0 && (
        <p className="text-sm text-muted-foreground">
          {filter.search
            ? `No public strategies match "${filter.search}".`
            : "No public strategies yet."}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {strategies.map((s) => {
          const isUnpublishing = unpublishingId === s.id
          return (
            <div
              key={s.id}
              className="flex flex-col rounded-lg border bg-card p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-semibold">{s.name}</h2>

                {isAdmin && (
                  <Button
                    size="icon"
                    variant="ghost"
                    className="-mr-2 -mt-2 h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive"
                    title="Unpublish"
                    aria-label={`Unpublish ${s.name}`}
                    disabled={isUnpublishing}
                    onClick={() => handleUnpublish(s)}
                  >
                    {isUnpublishing ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <EyeOff className="h-4 w-4" />
                    )}
                  </Button>
                )}
              </div>

              {s.description && (
                <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">
                  {s.description}
                </p>
              )}

              <div className="mt-4 flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => onOpenStrategy(s.id)}
                >
                  View
                </Button>
                <Button
                  size="sm"
                  disabled={copyingId === s.id}
                  onClick={() => handleCopy(s.id)}
                >
                  {copyingId === s.id
                    ? "Copying…"
                    : isAuthenticated
                      ? "Copy"
                      : "Log in to copy"}
                </Button>
              </div>
            </div>
          )
        })}
      </div>
    </main>
  )
}