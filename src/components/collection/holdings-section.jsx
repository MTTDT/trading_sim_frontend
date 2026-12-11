"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Check, Pencil, Trash2, X } from "lucide-react"
import {
  useHoldings,
  useDeleteHolding,
  useUpdateHolding,
} from "@/lib/hooks/use-holdings"
import { errorMessage } from "@/lib/api"
import { AddHoldingForm } from "./add-holding-form"

function HoldingRow({ holding, strategyId, collectionId, deleting, onDelete }) {
  const update = useUpdateHolding(strategyId, collectionId)
  const [editing, setEditing] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState(null)

  function startEdit() {
    setError(null)
    setEditing(true)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const quantityRaw = String(data.get("quantity") ?? "").trim()
    const notes = String(data.get("notes") ?? "").trim()

    // The API keeps the current value for fields that are left out.
    const payload = {}
    if (quantityRaw) {
      const q = Number(quantityRaw)
      if (!Number.isFinite(q) || q < 0) {
        setError("Quantity must be a number ≥ 0.")
        return
      }
      payload.quantity = q
    }
    if (notes) payload.notes = notes

    setSaving(true)
    setError(null)
    try {
      await update(holding.id, payload)
      setEditing(false)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setSaving(false)
    }
  }

  if (editing) {
    return (
      <li className="px-3 py-2 text-sm">
        <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
          <span className="w-16 font-medium">{holding.ticker ?? holding.symbol}</span>
          <Input
            name="quantity"
            type="number"
            step="any"
            defaultValue={holding.quantity ?? ""}
            placeholder="Quantity"
            aria-label="Quantity"
            className="h-8 w-28"
          />
          <Input
            name="notes"
            defaultValue={holding.notes ?? ""}
            placeholder="Notes"
            aria-label="Notes"
            className="h-8 min-w-40 flex-1"
          />
          <Button
            type="submit"
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            disabled={saving}
            title="Save"
          >
            <Check className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            disabled={saving}
            onClick={() => setEditing(false)}
            title="Cancel"
          >
            <X className="h-4 w-4" />
          </Button>
        </form>
        {error ? (
          <p role="alert" className="mt-2 text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </li>
    )
  }

  return (
    <li className="flex items-center justify-between px-3 py-2 text-sm">
      <div className="flex min-w-0 items-center gap-2">
        <span className="font-medium">{holding.ticker ?? holding.symbol}</span>
        <span className="text-muted-foreground">qty {holding.quantity ?? "—"}</span>
        {holding.notes ? (
          <span className="truncate text-muted-foreground">· {holding.notes}</span>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground"
          onClick={startEdit}
          title="Edit holding"
        >
          <Pencil className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          disabled={deleting}
          onClick={() => onDelete(holding.id, holding.symbol)}
          title="Delete holding"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </li>
  )
}

export function HoldingsSection({ strategyId, collectionId }) {
  const { holdings, isLoading } = useHoldings(strategyId, collectionId)
  const deleteHolding = useDeleteHolding(strategyId, collectionId)

  const [deletingId, setDeletingId] = React.useState(null)

  const handleDelete = async (id, symbol) => {
    if (!window.confirm(`Remove ${symbol} from this collection?`)) return

    setDeletingId(id)
    try {
      await deleteHolding(id)
    } catch (err) {
      alert("Failed to delete holding.")
    } finally {
      setDeletingId(null)
    }
  }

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
            <HoldingRow
              key={h.id}
              holding={h}
              strategyId={strategyId}
              collectionId={collectionId}
              deleting={deletingId === h.id}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

      <AddHoldingForm strategyId={strategyId} collectionId={collectionId} />
    </section>
  )
}