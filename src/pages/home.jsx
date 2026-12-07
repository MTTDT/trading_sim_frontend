"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { CollectionGrid } from "@/components/home/collection-grid"
import { CreateCollectionDialog } from "@/components/home//create-collection-dialog"
import { useDefaultStrategy } from "@/lib/hooks/use-strategies"

export function HomePage({ user, onOpenCollection }) {
  const { strategyId, isLoading } = useDefaultStrategy(user?.id)
  const [createOpen, setCreateOpen] = React.useState(false)

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Collections</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Group stocks into collections and attach strategies to them.
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)} disabled={isLoading}>
          New collection
        </Button>
      </div>

      <CollectionGrid
        strategyId={strategyId}
        isLoadingStrategy={isLoading}
        onOpenCollection={onOpenCollection}
      />

      <CreateCollectionDialog
        userId={user?.id}
        open={createOpen}
        onOpenChange={setCreateOpen}
      />
    </main>
  )
}