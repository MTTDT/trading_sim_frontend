"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useCollection } from "@/lib/hooks/use-collections"
import { useDefaultStrategy } from "@/lib/hooks/use-strategies"
import { HoldingsSection } from "@/components/collection/holdings-section"
import { StrategySection } from "@/components/collection/strategy-section"

export function CollectionPage({ user, collectionId, onBack }) {
  const { strategyId, isLoading: isLoadingStrategy } = useDefaultStrategy(user?.id)
  const { collection, isLoading, error } = useCollection(strategyId, collectionId)

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Button variant="ghost" onClick={onBack}>
          ← Back
        </Button>
      </div>

      {isLoadingStrategy || isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      ) : error || !collection ? (
        <p role="alert" className="text-sm text-destructive">
          Could not load this collection.
        </p>
      ) : (
        <>
          <header className="mb-8 space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              {collection.name}
            </h1>
            {collection.description ? (
              <p className="text-sm text-muted-foreground">
                {collection.description}
              </p>
            ) : null}
          </header>

          <div className="grid gap-8 lg:grid-cols-2">
            <HoldingsSection
              strategyId={strategyId}
              collectionId={collectionId}
            />
            <StrategySection
              userId={user?.id}
              collectionId={collectionId}
            />
          </div>
        </>
      )}
    </main>
  )
}