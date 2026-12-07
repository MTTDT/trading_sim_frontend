"use client"

import * as React from "react"
import { useHoldings } from "@/lib/hooks/use-holdings"
import { AddHoldingForm } from "./add-holding-form"

export function HoldingsSection({ strategyId, collectionId }) {
  const { holdings, isLoading } = useHoldings(strategyId, collectionId)

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-medium">Holdings</h2>

      {isLoading ? (
        <p className="text-sm text-muted-foreground">Loading...</p>
      ) : holdings.length === 0 ? (
        <p className="text-sm text-muted-foreground">No holdings yet.</p>
      ) : (
        <ul className="divide-y rounded-md border">
          {holdings.map((h) => (
            <li
              key={h.id}
              className="flex items-center justify-between px-3 py-2 text-sm"
            >
              <span className="font-medium">
                {h.ticker ?? h.stock_id}
              </span>
              <span className="text-muted-foreground">
                qty {h.quantity ?? "—"}
              </span>
            </li>
          ))}
        </ul>
      )}

      <AddHoldingForm strategyId={strategyId} collectionId={collectionId} />
    </section>
  )
}