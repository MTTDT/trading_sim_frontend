"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function StrategyCard({ strategy, onClick }) {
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
        <CardTitle className="truncate">{strategy.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {strategy.description ? (
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {strategy.description}
          </p>
        ) : (
          <p className="text-sm text-muted-foreground">No description</p>
        )}
        <div className="flex flex-wrap gap-2">
          {strategy.entry_mode ? (
            <Badge variant="secondary">entry: {strategy.entry_mode}</Badge>
          ) : null}
          {strategy.initial_capital != null ? (
            <Badge variant="outline">
              capital: {strategy.initial_capital}
            </Badge>
          ) : null}
        </div>
      </CardContent>
    </Card>
  )
}