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
import { useCreateIndicator } from "@/lib/hooks/use-indicators"
import { errorMessage } from "@/lib/api"

const textareaClass =
  "min-h-20 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"

export function CreateIndicatorDialog({ userId, open, onOpenChange }) {
  const create = useCreateIndicator(userId)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState(null)

  React.useEffect(() => {
    if (open) setError(null)
  }, [open])

  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get("name") ?? "").trim()
    const description = String(data.get("description") ?? "").trim()
    const formula = String(data.get("formula") ?? "").trim()
    const schemaRaw = String(data.get("param_schema") ?? "").trim()

    if (!name) return setError("Name is required.")
    if (!formula) return setError("Formula is required.")

    const payload = { name, formula, description: description || null }
    if (schemaRaw) {
      try {
        payload.param_schema = JSON.parse(schemaRaw)
      } catch {
        return setError("Parameter schema must be valid JSON.")
      }
    }

    setLoading(true)
    setError(null)
    try {
      await create(payload)
      onOpenChange(false)
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create indicator</DialogTitle>
          <DialogDescription>
            Once created, you can add it to any of your strategies.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <FormField id="indicator-name" label="Name">
            <Input id="indicator-name" name="name" placeholder="My momentum signal" />
          </FormField>
          <FormField id="indicator-description" label="Description">
            <Input id="indicator-description" name="description" placeholder="Optional" />
          </FormField>
          <FormField id="indicator-formula" label="Formula">
            <textarea
              id="indicator-formula"
              name="formula"
              className={textareaClass}
              placeholder="close > sma(close, 50)"
            />
          </FormField>
          <FormField id="indicator-params" label="Parameter schema (JSON, optional)">
            <textarea
              id="indicator-params"
              name="param_schema"
              className={textareaClass}
              placeholder='{"period": 50}'
            />
          </FormField>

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
              {loading ? "Creating..." : "Create indicator"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

// Drop-in button for the home page: owns its own open state.
export function CreateIndicatorButton({ userId }) {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Create indicator
      </Button>
      <CreateIndicatorDialog userId={userId} open={open} onOpenChange={setOpen} />
    </>
  )
}