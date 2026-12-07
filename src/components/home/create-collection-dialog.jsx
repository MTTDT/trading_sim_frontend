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
import { useCreateCollection } from "@/lib/hooks/use-collections"
import { errorMessage } from "@/lib/api"

export function CreateCollectionDialog({ strategyId, open, onOpenChange }) {
  const create = useCreateCollection(strategyId)
  const [errors, setErrors] = React.useState({})
  const [loading, setLoading] = React.useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const values = {
      name: String(data.get("name") ?? "").trim(),
      description: String(data.get("description") ?? "").trim(),
    }

    const next = {}
    if (!values.name) next.name = "Name is required."
    setErrors(next)
    if (Object.keys(next).length) return

    setLoading(true)
    try {
      await create(values)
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
          <DialogTitle>New collection</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} noValidate className="grid gap-4">
          <FormField id="collection-name" label="Name" error={errors.name}>
            <Input id="collection-name" name="name" placeholder="Growth stocks" />
          </FormField>
          <FormField id="collection-desc" label="Description">
            <Input id="collection-desc" name="description" placeholder="Optional" />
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