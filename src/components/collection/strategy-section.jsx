"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { FormField } from "@/components/auth/form-field"
import { useUserStrategies, useCreateStrategy } from "@/lib/hooks/use-strategies"
import { errorMessage } from "@/lib/api"

export function StrategySection({ userId, collectionId }) {
  const { strategies, isLoading } = useUserStrategies(userId)
  const createStrategy = useCreateStrategy(userId)
  const [selected, setSelected] = React.useState("")
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState(null)
  const [newName, setNewName] = React.useState("")

  async function handleCreate(e) {
    e.preventDefault()
    const name = newName.trim()
    if (!name) {
      setError("Strategy name is required.")
      return
    }
    setBusy(true)
    setError(null)
    try {
      const s = await createStrategy({ name, collection_id: collectionId })
      setSelected(String(s.id))
      setNewName("")
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="space-y-4">
      <h2 className="text-lg font-medium">Strategy</h2>

      <div className="space-y-2">
        <p className="text-sm text-muted-foreground">
          Attach an existing strategy to this collection.
        </p>
        <div className="flex gap-2">
          <Select value={selected} onValueChange={setSelected} disabled={isLoading}>
            <SelectTrigger className="w-64">
              <SelectValue placeholder="Choose a strategy" />
            </SelectTrigger>
            <SelectContent>
              {strategies.map((s) => (
                <SelectItem key={s.id} value={String(s.id)}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button disabled={!selected || busy}>Attach</Button>
        </div>
      </div>

      <form onSubmit={handleCreate} className="grid gap-2 rounded-lg border p-3">
        <p className="text-sm font-medium">Or create a new strategy</p>
        <FormField id="new-strategy-name" label="Name">
          <Input
            id="new-strategy-name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Mean reversion v1"
          />
        </FormField>
        <div>
          <Button type="submit" variant="outline" disabled={busy}>
            {busy ? "Creating..." : "Create strategy"}
          </Button>
        </div>
      </form>

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </section>
  )
}