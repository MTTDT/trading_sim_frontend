"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// State for a searchable, paged list. Matches the API's FilterRequest:
// `search`, `page` (0-based) and `page_length`.
// The search text is debounced, and the page resets to 0 when it changes.
export function useFilter(pageLength = 12) {
  const [input, setInput] = React.useState("")
  const [search, setSearch] = React.useState("")
  const [page, setPage] = React.useState(0)

  React.useEffect(() => {
    const t = setTimeout(() => {
      setSearch(input.trim())
      setPage(0)
    }, 300)
    return () => clearTimeout(t)
  }, [input])

  return { input, setInput, search, page, setPage, pageLength }
}

export function FilterBar({ filter, count, placeholder = "Search by name…" }) {
  const { input, setInput, page, setPage, pageLength } = filter
  const hasNext = count >= pageLength

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <Input
        type="search"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={placeholder}
        aria-label="Search"
        className="max-w-xs"
      />
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </Button>
        <span className="text-sm text-muted-foreground">Page {page + 1}</span>
        <Button
          variant="outline"
          size="sm"
          disabled={!hasNext}
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}