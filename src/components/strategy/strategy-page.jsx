"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useStrategy, useUpdateStrategy } from "@/lib/hooks/use-strategies"
import { errorMessage } from "@/lib/api"
import { CollectionGrid } from "./collection-grid"
import { CreateCollectionDialog } from "./create-collection-dialog"
import { EditStrategyDialog } from "./edit-strategy-dialog"
import { BacktestDialog } from "./backtest-dialog"
import { AddIndicatorDialog } from "./add-indicator-dialog"
import { StrategyIndicatorsSection } from "./strategy-indicators-section"
import { useCollections, useDeleteCollection } from "@/lib/hooks/use-collections"

export function StrategyPage({ strategyId, onBack, onOpenCollection }) {
  const { strategy, isLoading: loadingStrategy, error } = useStrategy(strategyId)
  const { collections, isLoading } = useCollections(strategyId)
  const deleteCollection = useDeleteCollection()
  const update = useUpdateStrategy(strategyId)
  const [createOpen, setCreateOpen] = React.useState(false)
  const [editOpen, setEditOpen] = React.useState(false)
  const [backtestOpen, setBacktestOpen] = React.useState(false)
  const [indicatorOpen, setIndicatorOpen] = React.useState(false)
  const [publicLoading, setPublicLoading] = React.useState(false)
  const [publicError, setPublicError] = React.useState(null)
  const [deletingId, setDeletingId] = React.useState(null)
  const [deleteError, setDeleteError] = React.useState(null)

  async function togglePublic() {
    setPublicLoading(true)
    setPublicError(null)
    try {
      await update({ public: !strategy.public })
    } catch (err) {
      setPublicError(errorMessage(err))
    } finally {
      setPublicLoading(false)
    }
  }
  const handleDeleteCollection = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"? This will remove all its holdings.`)) {
      return
    }

    setDeleteError(null)
    setDeletingId(id)
    try {
      await deleteCollection(strategyId, id)
    } catch (err) {
      setDeleteError(errorMessage(err))
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between gap-2">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        {strategy ? (
          <Button
            variant={strategy.public ? "default" : "outline"}
            aria-pressed={strategy.public}
            disabled={publicLoading}
            onClick={togglePublic}
          >
            Public
          </Button>
        ) : null}
      </div>
      {publicError ? (
        <p role="alert" className="mb-4 text-right text-sm text-destructive">
          {publicError}
        </p>
      ) : null}
      {deleteError && (
        <p role="alert" className="mb-4 text-right text-sm text-destructive">
          {deleteError}
        </p>
      )}

      {loadingStrategy ? (
        <Skeleton className="h-8 w-64" />
      ) : error || !strategy ? (
        <p role="alert" className="text-sm text-destructive">
          Could not load this strategy.
        </p>
      ) : (
        <>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                {strategy.name}
              </h1>
              {strategy.description ? (
                <p className="mt-1 text-sm text-muted-foreground">
                  {strategy.description}
                </p>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => setEditOpen(true)}>
                Edit
              </Button>
              <Button variant="outline" onClick={() => setIndicatorOpen(true)}>
                Add indicator
              </Button>
              <Button variant="outline" onClick={() => setBacktestOpen(true)}>
                Backtest
              </Button>
              <Button onClick={() => setCreateOpen(true)}>New collection</Button>
            </div>
          </div>

          <StrategyIndicatorsSection strategyId={strategyId} />

          <CollectionGrid
            collections={collections}
            isLoading={isLoading}
            onOpenCollection={onOpenCollection}
            onDeleteCollection={handleDeleteCollection}
            deletingId={deletingId}
          />

          <CreateCollectionDialog
            strategyId={strategyId}
            open={createOpen}
            onOpenChange={setCreateOpen}
          />
          <EditStrategyDialog
            strategy={strategy}
            open={editOpen}
            onOpenChange={setEditOpen}
          />
          <AddIndicatorDialog
            strategyId={strategyId}
            open={indicatorOpen}
            onOpenChange={setIndicatorOpen}
          />
          <BacktestDialog
            strategyId={strategyId}
            open={backtestOpen}
            onOpenChange={setBacktestOpen}
          />
        </>
      )}
    </main>
  )
}