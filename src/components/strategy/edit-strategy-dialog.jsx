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
import { useUpdateStrategy } from "@/lib/hooks/use-strategies"
import { errorMessage } from "@/lib/api"

// Must match the modes understood by the API.
const MODES = ["all", "any", "majority", "weighted"]

// kind: pct -> (0, 100], threshold -> [0, 1], capital -> > 0, int -> integer >= 1
const NUMBER_FIELDS = [
  { name: "initial_capital", label: "Initial capital", kind: "capital" },
  { name: "max_position_pct", label: "Max position %", kind: "pct" },
  { name: "risk_per_trade_pct", label: "Risk per trade %", kind: "pct" },
  { name: "max_open_positions", label: "Max open positions", kind: "int" },
  { name: "stop_loss_pct", label: "Stop loss %", kind: "pct" },
  { name: "take_profit_pct", label: "Take profit %", kind: "pct" },
  { name: "trailing_stop_pct", label: "Trailing stop %", kind: "pct" },
  { name: "max_drawdown_pct", label: "Max drawdown %", kind: "pct" },
  { name: "entry_threshold", label: "Entry threshold (0–1)", kind: "threshold" },
  { name: "exit_threshold", label: "Exit threshold (0–1)", kind: "threshold" },
]

const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"

function checkNumber(field, v) {
  if (!Number.isFinite(v)) return `${field.label} must be a number.`
  switch (field.kind) {
    case "pct":
      return v > 0 && v <= 100 ? null : `${field.label} must be in (0, 100].`
    case "threshold":
      return v >= 0 && v <= 1 ? null : `${field.label} must be between 0 and 1.`
    case "capital":
      return v > 0 ? null : `${field.label} must be greater than 0.`
    case "int":
      return Number.isInteger(v) && v >= 1 ? null : `${field.label} must be a whole number ≥ 1.`
  }
  return null
}

export function EditStrategyDialog({ strategy, open, onOpenChange }) {
  const update = useUpdateStrategy(strategy.id)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState(null)

  React.useEffect(() => {
    if (open) setError(null)
  }, [open])

  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    if (!name) {
      setError("Name is required.")
      return
    }

    // The API treats missing fields as "keep current value",
    // so only send what is filled in.
    const payload = { name }
    const description = String(data.get("description") ?? "").trim()
    if (description) payload.description = description
    payload.entry_mode = String(data.get("entry_mode"))
    payload.exit_mode = String(data.get("exit_mode"))

    for (const field of NUMBER_FIELDS) {
      const raw = String(data.get(field.name) ?? "").trim()
      if (!raw) continue
      const value = Number(raw)
      const problem = checkNumber(field, value)
      if (problem) {
        setError(problem)
        return
      }
      payload[field.name] = value
    }

    setLoading(true)
    setError(null)
    try {
      await update(payload)
      onOpenChange(false)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit strategy</DialogTitle>
          <DialogDescription>
            Blank number fields keep their current value.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <FormField id="strategy-name" label="Name">
            <Input id="strategy-name" name="name" defaultValue={strategy.name} />
          </FormField>
          <FormField id="strategy-description" label="Description">
            <Input
              id="strategy-description"
              name="description"
              defaultValue={strategy.description ?? ""}
              placeholder="Optional"
            />
          </FormField>

          <div className="grid gap-3 sm:grid-cols-2">
            <FormField id="strategy-entry-mode" label="Entry mode">
              <select
                id="strategy-entry-mode"
                name="entry_mode"
                defaultValue={strategy.entry_mode}
                className={selectClass}
              >
                {MODES.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </FormField>
            <FormField id="strategy-exit-mode" label="Exit mode">
              <select
                id="strategy-exit-mode"
                name="exit_mode"
                defaultValue={strategy.exit_mode}
                className={selectClass}
              >
                {MODES.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </FormField>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {NUMBER_FIELDS.map((f) => (
              <FormField key={f.name} id={`strategy-${f.name}`} label={f.label}>
                <Input
                  id={`strategy-${f.name}`}
                  name={f.name}
                  type="number"
                  step="any"
                  defaultValue={strategy[f.name] ?? ""}
                />
              </FormField>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Thresholds only apply when the mode is “weighted”.
          </p>

          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}