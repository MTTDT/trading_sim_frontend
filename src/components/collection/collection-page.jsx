"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { useCollection } from "@/lib/hooks/use-collections"
import { HoldingsSection } from "./holdings-section"
import { EditCollectionDialog } from "./edit-collection-dialog"

export function CollectionPage({ strategyId, collectionId, onBack }) {
  const { collection, isLoading, error } = useCollection(strategyId, collectionId)
  const [editOpen, setEditOpen] = React.useState(false)

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack}>← Back to strategy</Button>
      </div>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : error || !collection ? (
        <p role="alert" className="text-sm text-destructive">
          Could not load this collection.
        </p>
      ) : (
        <>
          <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                {collection.name}
              </h1>
              {collection.description ? (
                <p className="mt-1 text-sm text-muted-foreground">
                  {collection.description}
                </p>
              ) : null}
            </div>
            <Button variant="outline" onClick={() => setEditOpen(true)}>
              Edit
            </Button>
          </div>

          <HoldingsSection strategyId={strategyId} collectionId={collectionId} />

          <EditCollectionDialog
            strategyId={strategyId}
            collection={collection}
            open={editOpen}
            onOpenChange={setEditOpen}
          />
        </>
      )}
    </main>
  )
}