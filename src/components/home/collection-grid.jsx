"use client"

import * as React from "react"
import { useCollections } from "@/lib/hooks/use-collections"
import { CollectionCard } from "./collection-card"
import { EmptyState } from "./empty-state"
import { Skeleton } from "@/components/ui/skeleton"

export function CollectionGrid({
  strategyId,
  isLoadingStrategy,
  onOpenCollection,
}) {
  const { collections, isLoading, error } = useCollections(strategyId)

  if (isLoadingStrategy || isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-40 w-full rounded-xl" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <p role="alert" className="text-sm text-destructive">
        Could not load collections.
      </p>
    )
  }

  if (collections.length === 0) return <EmptyState />

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {collections.map((c) => (
        <CollectionCard
          key={c.id}
          collection={c}
          onClick={() => onOpenCollection(c.id)}
        />
      ))}
    </div>
  )
}