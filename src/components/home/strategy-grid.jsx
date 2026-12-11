"use client"

import * as React from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { StrategyCard } from "./strategy-card"

export function StrategyGrid({ 
  strategies, 
  isLoading, 
  error, 
  onOpenStrategy, 
  onDeleteStrategy, 
  deletingId 
}) {
  if (isLoading) {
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
        Could not load strategies.
      </p>
    )
  }

  if (strategies.length === 0) {
    return (
      <div className="grid place-items-center rounded-xl border border-dashed py-20 text-center">
        <div className="space-y-2">
          <h2 className="text-lg font-medium">No strategies yet</h2>
          <p className="text-sm text-muted-foreground">
            Use “New strategy” to create your first one.
          </p>
        </div>
      </div>
    )
  }

    return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {strategies.map((s) => (
        <StrategyCard 
          key={s.id} 
          strategy={s} 
          onClick={() => onOpenStrategy(s.id)} 
          onDelete={onDeleteStrategy}
          isDeleting={deletingId === s.id}
        />
      ))}
    </div>
  )
}