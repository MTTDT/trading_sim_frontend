"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function CollectionCard({ collection, onClick, onDelete, isDeleting }) {
  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          onClick?.()
        }
      }}
      className={cn(
        "cursor-pointer transition-colors relative group",
        "hover:border-primary/60 hover:bg-muted/40",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="truncate pr-4">{collection.name}</CardTitle>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          disabled={isDeleting}
          onClick={(e) => {
            e.stopPropagation() // Prevent opening the collection
            onDelete(collection.id, collection.name)
          }}
          title="Delete collection"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardHeader>
      {/* <CardContent>
        <Badge variant="secondary">
          {collection.holding_count ?? 0} holdings
        </Badge>
      </CardContent> */}
    </Card>
  )
}