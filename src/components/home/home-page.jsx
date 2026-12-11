"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { useUserStrategies, useDeleteStrategy } from "@/lib/hooks/use-strategies"
import { StrategyGrid } from "./strategy-grid"
import { CreateStrategyDialog } from "./create-strategy-dialog"
import { FilterBar, useFilter } from "@/components/filter-bar"
import { errorMessage } from "@/lib/api"

export function HomePage({ user, onOpenStrategy }) {
  const filter = useFilter()
  const { strategies, isLoading, error } = useUserStrategies(user?.id, filter)
  const deleteStrategy = useDeleteStrategy()

  const [createOpen, setCreateOpen] = React.useState(false)
  const [deletingId, setDeletingId] = React.useState(null)
  const [deleteError, setDeleteError] = React.useState(null)

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return

    setDeleteError(null)
    setDeletingId(id)
    try {
      await deleteStrategy(id)
    } catch (err) {
      setDeleteError(errorMessage(err))
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight font-['Bitcount_Grid_Double']">Strategies</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Each strategy holds collections of stocks and its own trading settings.
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>New strategy</Button>
      </div>

      <FilterBar filter={filter} count={strategies.length} />

      {deleteError && (
        <p className="mb-4 text-sm text-destructive">{deleteError}</p>
      )}

      <StrategyGrid
        strategies={strategies}
        isLoading={isLoading}
        error={error}
        onOpenStrategy={onOpenStrategy}
        onDeleteStrategy={handleDelete}
        deletingId={deletingId}
      />

      <CreateStrategyDialog
        userId={user?.id}
        open={createOpen}
        onOpenChange={setCreateOpen}
      />
    </main>
  )
}