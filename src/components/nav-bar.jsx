import * as React from "react"
import { useAuth } from "@/lib/auth"
import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar"

export default function NavBar({ onHome, onPublicStrategies }) {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <button
          onClick={onHome}
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground text-sm">
            S
          </span>
          <span className="hidden sm:inline">Strategy</span>
        </button>

        <Menubar className="border-0 bg-transparent p-0">
          <MenubarMenu>
            <MenubarTrigger className="cursor-pointer font-medium" onClick={onHome}>
              Home
            </MenubarTrigger>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger
              className="cursor-pointer font-medium"
              onClick={onPublicStrategies}
            >
              Public Strategies
            </MenubarTrigger>
          </MenubarMenu>
        </Menubar>

        <div className="ml-auto" />

        <Menubar className="border-0 bg-transparent p-0">
          <MenubarMenu>
            <MenubarTrigger className="cursor-pointer gap-2 font-medium">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-muted text-xs font-semibold uppercase">
                {user?.name?.charAt(0) ?? "?"}
              </span>
              <span className="hidden sm:inline">{user?.name}</span>
            </MenubarTrigger>
            <MenubarContent align="end" className="min-w-48">
              <MenubarGroup>
                <MenubarItem>Profile</MenubarItem>
                <MenubarItem>Settings</MenubarItem>
              </MenubarGroup>
              <MenubarSeparator />
              <MenubarGroup>
                <MenubarItem onSelect={logout}>Log out</MenubarItem>
              </MenubarGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </div>
    </header>
  )
}