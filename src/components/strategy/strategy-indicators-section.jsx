"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import {
  useIndicators,
  useStrategyIndicators,
  useRemoveStrategyIndicator,
} from "@/lib/hooks/use-indicators"
import { errorMessage } from "@/lib/api"

export function StrategyIndicatorsSection({ strategyId }) {
  const { links, isLoading } = useStrategyIndicators(strategyId)
  const { indicators } = useIndicators()
  const remove = useRemoveStrategyIndicator(strategyId)
  const [error, setError] = React.useState(null)

  const nameOf = (id) => indicators.find((i) => i.id === id)?.name ?? "Indicator"

  async function handleRemove(linkId) {
    setError(null)
    try {
      await remove(linkId)
    } catch (err) {
      setError(errorMessage(err))
    }
  }

  return (
    <section className="mb-8">
      <h2 className="mb-3 text-sm font-medium text-muted-foreground">Indicators</h2>

      {isLoading ? (
        <Skeleton className="h-12 w-full" />
      ) : links.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          No indicators attached yet.
        </p>
      ) : (
        <ul className="grid gap-2">
          {links.map((l) => (
            <li
              key={l.id}
              className="flex items-center justify-between gap-3 rounded-lg border p-3"
            >
              <div className="min-w-0">
                <p className="text-sm font-medium">
                  {nameOf(l.indicator_id)}{" "}
                  <span className="font-normal text-muted-foreground">
                    · {l.role} · weight {l.weight}
                  </span>
                </p>
                <p className="truncate font-mono text-xs text-muted-foreground">
                  {JSON.stringify(l.params)}
                </p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleRemove(l.id)}>
                Remove
              </Button>
            </li>
          ))}
        </ul>
      )}

      {error ? (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </section>
  )
}