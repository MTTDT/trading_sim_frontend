"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react" 
import { cn } from "@/lib/utils"

export function StrategyCard({ strategy, onClick, onDelete, isDeleting }) {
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
        "hover:border-primary/60 hover:bg-muted/40 hover:scale-105",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="truncate pr-4">{strategy.name}</CardTitle>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          disabled={isDeleting}
          onClick={(e) => {
            e.stopPropagation() 
            onDelete(strategy.id, strategy.name)
          }}
          title="Delete strategy"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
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