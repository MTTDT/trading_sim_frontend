"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { useCollection } from "@/lib/hooks/use-collections"
import { HoldingsSection } from "./holdings-section"

export function CollectionPage({ strategyId, collectionId, onBack }) {
  const { collection, isLoading, error } = useCollection(strategyId, collectionId)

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
          <h1 className="mb-8 text-2xl font-semibold tracking-tight">
            {collection.name}
          </h1>
          <HoldingsSection strategyId={strategyId} collectionId={collectionId} />
        </>
      )}
    </main>
  )
}