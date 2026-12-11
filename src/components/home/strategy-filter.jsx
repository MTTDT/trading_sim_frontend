// components/strategy-filter.jsx
"use client"

import * as React from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function StrategyFilter({
  search,
  onSearchChange,
  pageLength,
  onPageLengthChange,
  onReset,
  isFetching,
}) {
  // Debounce the search input so we don't hit the API on every keystroke.
  const [localSearch, setLocalSearch] = React.useState(search ?? "")
  const [localPageLength, setLocalPageLength] = React.useState(
    String(pageLength ?? 20)
  )

  // Sync down when parent changes (e.g. reset).
  React.useEffect(() => {
    setLocalSearch(search ?? "")
  }, [search])

  React.useEffect(() => {
    setLocalPageLength(String(pageLength ?? 20))
  }, [pageLength])

  React.useEffect(() => {
    const t = setTimeout(() => {
      if ((localSearch ?? "") !== (search ?? "")) {
        onSearchChange(localSearch)
      }
    }, 300)
    return () => clearTimeout(t)
  }, [localSearch, search, onSearchChange])

  const commitPageLength = () => {
    const n = Number(localPageLength)
    if (Number.isFinite(n) && n > 0) {
      onPageLengthChange(Math.min(100, Math.floor(n)))
    } else {
      setLocalPageLength(String(pageLength ?? 20))
    }
  }

  const isDirty = Boolean(search) || pageLength !== 20

  return (
    <div className="mb-6 flex flex-wrap items-end gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <label
          htmlFor="strategy-search"
          className="text-xs font-medium text-muted-foreground"
        >
          Search by name
        </label>
        <Input
          id="strategy-search"
          type="search"
          placeholder="Search strategies…"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          className="max-w-sm"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label
          htmlFor="strategy-page-length"
          className="text-xs font-medium text-muted-foreground"
        >
          Per page
        </label>
        <Input
          id="strategy-page-length"
          type="number"
          min={1}
          max={100}
          value={localPageLength}
          onChange={(e) => setLocalPageLength(e.target.value)}
          onBlur={commitPageLength}
          onKeyDown={(e) => {
            if (e.key === "Enter") commitPageLength()
          }}
          className="w-24"
        />
      </div>

      {isFetching && (
        <span className="pb-2 text-xs text-muted-foreground">Loading…</span>
      )}

      {isDirty && (
        <Button
          variant="ghost"
          size="sm"
          className="mb-0.5"
          onClick={() => {
            setLocalSearch("")
            setLocalPageLength("20")
            onReset()
          }}
        >
          Reset
        </Button>
      )}
    </div>
  )
}