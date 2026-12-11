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
import { useUpdateCollection } from "@/lib/hooks/use-collections"
import { errorMessage } from "@/lib/api"

export function EditCollectionDialog({ strategyId, collection, open, onOpenChange }) {
  const update = useUpdateCollection(strategyId, collection.id)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState(null)

  // Only offer a description if the API's collection has one.
  const hasDescription = "description" in collection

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

    const payload = { name }
    if (hasDescription) {
      const description = String(data.get("description") ?? "").trim()
      if (description) payload.description = description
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
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit collection</DialogTitle>
          <DialogDescription>Change the details of this collection.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <FormField id="collection-name" label="Name">
            <Input id="collection-name" name="name" defaultValue={collection.name} />
          </FormField>
          {hasDescription ? (
            <FormField id="collection-description" label="Description">
              <Input
                id="collection-description"
                name="description"
                defaultValue={collection.description ?? ""}
                placeholder="Optional"
              />
            </FormField>
          ) : null}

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