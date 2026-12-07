"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useStrategy } from "@/lib/hooks/use-strategies"
import { useCollections } from "@/lib/hooks/use-collections"
import { CollectionGrid } from "./collection-grid"
import { CreateCollectionDialog } from "./create-collection-dialog"

export function StrategyPage({ strategyId, onBack, onOpenCollection }) {
  const { strategy, isLoading: loadingStrategy, error } = useStrategy(strategyId)
  const { collections, isLoading } = useCollections(strategyId)
  const [createOpen, setCreateOpen] = React.useState(false)

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack}>← Back</Button>
      </div>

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
            <Button onClick={() => setCreateOpen(true)}>New collection</Button>
          </div>

          <CollectionGrid
            collections={collections}
            isLoading={isLoading}
            onOpenCollection={onOpenCollection}
          />

          <CreateCollectionDialog
            strategyId={strategyId}
            open={createOpen}
            onOpenChange={setCreateOpen}
          />
        </>
      )}
    </main>
  )
}