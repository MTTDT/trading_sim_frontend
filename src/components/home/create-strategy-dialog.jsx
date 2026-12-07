"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { FormField } from "@/components/auth/form-field"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { useCreateStrategy } from "@/lib/hooks/use-strategies"
import { errorMessage } from "@/lib/api"

export function CreateStrategyDialog({ userId, open, onOpenChange }) {
  const createStrategy = useCreateStrategy(userId)
  const [errors, setErrors] = React.useState({})
  const [loading, setLoading] = React.useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const values = {
      name: String(data.get("name") ?? "").trim(),
      description: String(data.get("description") ?? "").trim() || null,
    }

    const next = {}
    if (!values.name) next.name = "Name is required."
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    try {
      await createStrategy(values)
      onOpenChange(false)
    } catch (err) {
      setErrors({ form: errorMessage(err) })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>New strategy</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
          <FormField id="strategy-name" label="Name" error={errors.name}>
            <Input id="strategy-name" name="name" placeholder="Mean reversion v1" />
          </FormField>
          <FormField id="strategy-desc" label="Description">
            <Input id="strategy-desc" name="description" placeholder="Optional" />
          </FormField>
          {errors.form ? (
            <p role="alert" className="text-sm text-destructive">
              {errors.form}
            </p>
          ) : null}
          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}