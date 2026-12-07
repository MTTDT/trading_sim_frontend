"use client"

import * as React from "react"

export function EmptyState() {
  return (
    <div className="grid place-items-center rounded-xl border border-dashed py-20 text-center">
      <div className="space-y-2">
        <h2 className="text-lg font-medium">No collections yet</h2>
        <p className="text-sm text-muted-foreground">
          Use “New collection” to create your first one.
        </p>
      </div>
    </div>
  )
}