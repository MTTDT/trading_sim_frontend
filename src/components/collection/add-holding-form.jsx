"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FormField } from "@/components/auth/form-field"
import { useAddHolding } from "@/lib/hooks/use-holdings"
import { errorMessage } from "@/lib/api"

export function AddHoldingForm({ strategyId, collectionId }) {
  const add = useAddHolding(strategyId, collectionId)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const stockSymbols = String(data.get("stock_symbols") ?? "").trim()
    const quantityRaw = String(data.get("quantity") ?? "").trim()
    const notesRaw = String(data.get("notes") ?? "").trim()

    if (!stockSymbols) {
      setError("Stock Symbols is required.")
      return
    }

    const payload = {
      symbol: stockSymbols,
      quantity: quantityRaw ? Number(quantityRaw) : null,
      notes: notesRaw || null,
    }

    setLoading(true)
    setError(null)
    try {
      await add(payload)
      form.reset()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-3 rounded-lg border p-3">
      <div className="grid gap-3 sm:grid-cols-3">
        <FormField id="holding-stock" label="Stock Symbols">
          <Input id="holding-stock" name="stock_symbols" placeholder="AAPL" />
        </FormField>
        <FormField id="holding-qty" label="Quantity">
          <Input id="holding-qty" name="quantity" type="number" step="any" placeholder="10" />
        </FormField>
        <FormField id="holding-notes" label="Notes">
          <Input id="holding-notes" name="notes" placeholder="Optional" />
        </FormField>
      </div>
      <div>
        <Button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add holding"}
        </Button>
      </div>
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </form>
  )
}