"use client"

import * as React from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { CollectionCard } from "./collection-card"

export function CollectionGrid({ 
  collections, 
  isLoading, 
  onOpenCollection, 
  onDeleteCollection, 
  deletingId 
}) {  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    )
  }

  if (collections.length === 0) {
    return (
      <div className="grid place-items-center rounded-xl border border-dashed py-16 text-center">
        <p className="text-sm text-muted-foreground">
          No collections yet. Create one to start adding stocks.
        </p>
      </div>
    )
  }

    return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {collections.map((c) => (
        <CollectionCard
          key={c.id}
          collection={c}
          onClick={() => onOpenCollection(c.id)}
          onDelete={onDeleteCollection}
          isDeleting={deletingId === c.id}
        />
      ))}
    </div>
  )
}