import * as React from "react"
import { Button } from "@/components/ui/button"

const CREATOR_URL = "https://github.com/MTTDT"

export function Footer({ isAuthenticated, onLogout }) {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <p className="text-sm text-muted-foreground">
          Created by{" "}
          <a
            href={CREATOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            MTTDT
          </a>
        </p>

        {isAuthenticated ? (
          <Button variant="ghost" size="sm" onClick={onLogout}>
            Log out
          </Button>
        ) : null}
      </div>
    </footer>
  )
}