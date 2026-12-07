"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function CollectionCard({ collection, onClick }) {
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
        "cursor-pointer transition-colors",
        "hover:border-primary/60 hover:bg-muted/40",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      )}
    >
      <CardHeader>
        <CardTitle className="truncate">{collection.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {collection.description ? (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {collection.description}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">No description</p>
        )}
        <Badge variant="secondary">
          {collection.holding_count ?? 0} holdings
        </Badge>
      </CardContent>
    </Card>
  )
}