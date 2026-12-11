"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FormField } from "@/components/auth/form-field"
import { useIndicators, useAddStrategyIndicator } from "@/lib/hooks/use-indicators"
import { errorMessage } from "@/lib/api"

const ROLES = ["entry", "exit", "filter"]

// Sensible starting params for the built-in indicators the backtester knows.
const DEFAULT_PARAMS = {
  sma_cross: { fast: 10, slow: 30 },
  rsi: { period: 14, level: 30, direction: "below" },
}

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
const textareaClass =
  "min-h-20 w-full rounded-md border border-input bg-transparent px-3 py-2 font-mono text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"

function paramsFor(indicator) {
  const p = indicator ? DEFAULT_PARAMS[indicator.builtin_key] : null
  return JSON.stringify(p ?? {}, null, 2)
}

function AddIndicatorForm({ strategyId, onDone }) {
  const { indicators, isLoading } = useIndicators()
  const add = useAddStrategyIndicator(strategyId)
  const [indicatorId, setIndicatorId] = React.useState("")
  const [paramsText, setParamsText] = React.useState("{}")
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState(null)

  function choose(id) {
    setIndicatorId(id)
    setParamsText(paramsFor(indicators.find((i) => i.id === id)))
  }

  // preselect the first indicator once the list has loaded
  React.useEffect(() => {
    if (!indicatorId && indicators.length) choose(indicators[0].id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [indicators])

  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (!indicatorId) return setError("Choose an indicator.")

    let params
    try {
      params = JSON.parse(paramsText.trim() || "{}")
    } catch {
      return setError("Parameters must be valid JSON.")
    }

    const weightRaw = String(data.get("weight") ?? "").trim()
    const payload = { indicator_id: indicatorId, role: String(data.get("role")), params }
    if (weightRaw) {
      const w = Number(weightRaw)
      if (!Number.isFinite(w) || w <= 0) return setError("Weight must be greater than 0.")
      payload.weight = w
    }

    setLoading(true)
    setError(null)
    try {
      await add(payload)
      onDone()
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  if (!isLoading && indicators.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        You have no indicators yet. Create one from the home page first.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <FormField id="add-ind-indicator" label="Indicator">
        <select
          id="add-ind-indicator"
          value={indicatorId}
          onChange={(e) => choose(e.target.value)}
          className={selectClass}
        >
          {indicators.map((i) => (
            <option key={i.id} value={i.id}>
              {i.name}
              {i.user_id ? "" : " (built-in)"}
            </option>
          ))}
        </select>
      </FormField>

      <div className="grid gap-3 sm:grid-cols-2">
        <FormField id="add-ind-role" label="Role">
          <select id="add-ind-role" name="role" defaultValue="entry" className={selectClass}>
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </FormField>
        <FormField id="add-ind-weight" label="Weight">
          <Input id="add-ind-weight" name="weight" type="number" step="any" defaultValue="1" />
        </FormField>
      </div>

      <FormField id="add-ind-params" label="Parameters (JSON)">
        <textarea
          id="add-ind-params"
          value={paramsText}
          onChange={(e) => setParamsText(e.target.value)}
          className={textareaClass}
        />
      </FormField>

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add to strategy"}
        </Button>
      </DialogFooter>
    </form>
  )
}

export function AddIndicatorDialog({ strategyId, open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add indicator</DialogTitle>
          <DialogDescription>
            Attach an indicator to this strategy. The same indicator can be
            used in several strategies.
          </DialogDescription>
        </DialogHeader>
        <AddIndicatorForm strategyId={strategyId} onDone={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}