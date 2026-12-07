"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { useUserStrategies } from "@/lib/hooks/use-strategies"
import { StrategyGrid } from "./strategy-grid"
import { CreateStrategyDialog } from "./create-strategy-dialog"

export function HomePage({ user, onOpenStrategy }) {
  const { strategies, isLoading, error } = useUserStrategies(user?.id)
  const [createOpen, setCreateOpen] = React.useState(false)

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Strategies</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Each strategy holds collections of stocks and its own trading settings.
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>New strategy</Button>
      </div>

      <StrategyGrid
        strategies={strategies}
        isLoading={isLoading}
        error={error}
        onOpenStrategy={onOpenStrategy}
      />

      <CreateStrategyDialog
        userId={user?.id}
        open={createOpen}
        onOpenChange={setCreateOpen}
      />
    </main>
  )
}