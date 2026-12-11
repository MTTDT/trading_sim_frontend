import * as React from "react"
import { Menu, X } from "lucide-react"
import { useAuth } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar"

export default function NavBar({
  isAuthenticated,
  onHome,
  onUsers,
  onPublicStrategies,
  onLogin,
  onLogout,
}) {
  const { user } = useAuth()
  const [mobileOpen, setMobileOpen] = React.useState(false)

  const isAdmin = isAuthenticated && user?.role === "admin"

  const go = (fn) => () => {
    setMobileOpen(false)
    fn?.()
  }

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const handler = (e) => e.matches && setMobileOpen(false)
    mq.addEventListener("change", handler)
    return () => mq.removeEventListener("change", handler)
  }, [])

  React.useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [mobileOpen])

  const navItems = [
    isAuthenticated && { label: "Home", onClick: onHome },
    { label: "Public Strategies", onClick: onPublicStrategies },
    isAdmin && { label: "Users", onClick: onUsers },
  ].filter(Boolean)

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          onClick={go(onHome)}
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground text-sm">
            S
          </span>
          <span className="hidden sm:inline">Strategy</span>
        </button>

        {/* Desktop nav (left) */}
        <Menubar className="hidden border-0 bg-transparent p-0 md:flex">
          {isAuthenticated && (
            <MenubarMenu>
              <MenubarTrigger className="cursor-pointer font-medium" onClick={onHome}>
                Home
              </MenubarTrigger>
            </MenubarMenu>
          )}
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

        {/* Desktop nav (right) */}
        <div className="hidden items-center gap-2 md:flex">
          {isAdmin && (
            <Menubar className="border-0 bg-transparent p-0">
              <MenubarMenu>
                <MenubarTrigger className="cursor-pointer font-medium" onClick={onUsers}>
                  Users
                </MenubarTrigger>
              </MenubarMenu>
            </Menubar>
          )}

          {isAuthenticated ? (
            <Menubar className="border-0 bg-transparent p-0">
              <MenubarMenu>
                <MenubarTrigger className="cursor-pointer gap-2 font-medium">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-muted text-xs font-semibold uppercase">
                    {user?.name?.charAt(0) ?? "?"}
                  </span>
                  <span>{user?.name}</span>
                </MenubarTrigger>
                <MenubarContent align="end" className="min-w-48">
                  <MenubarGroup>
                    <MenubarItem onClick={() => onLogout?.()}>Log out</MenubarItem>                  
                  </MenubarGroup>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
          ) : (
            <Button size="sm" onClick={onLogin}>
              Log in
            </Button>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Backdrop: fades in/out, tap outside to close */}
      <div
        className={[
          "fixed inset-0 top-14 z-30 bg-black/20 md:hidden",
          "transition-[translate,transform,visibility] duration-1000 ease-out motion-reduce:transition-none",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      {/* Clipping wrapper: panel slides out from under the header bar.
          pb-4 leaves room so the panel's shadow isn't clipped. */}
      <div className="pointer-events-none absolute inset-x-0 top-14 z-40 overflow-hidden pb-4 md:hidden">
        <nav
          id="mobile-nav"
          className={[
            "border-b bg-background shadow-md motion-reduce:!transition-none",
            mobileOpen ? "pointer-events-auto" : "",
          ].join(" ")}
          style={{
            transform: mobileOpen ? "translateY(0)" : "translateY(-100%)",
            visibility: mobileOpen ? "visible" : "hidden",
            transition: "transform 300ms ease-out, visibility 300ms",
          }}
        >
          <div className="flex flex-col gap-1 px-4 py-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={go(item.onClick)}
                className="rounded-md px-3 py-2 text-left text-sm font-medium hover:bg-accent hover:text-accent-foreground"
              >
                {item.label}
              </button>
            ))}

            <div className="my-2 border-t" />

            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 px-3 py-2">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-muted text-xs font-semibold uppercase">
                    {user?.name?.charAt(0) ?? "?"}
                  </span>
                  <span className="text-sm font-medium">{user?.name}</span>
                </div>
                <button
                  onClick={go(onLogout)}
                  className="rounded-md px-3 py-2 text-left text-sm font-medium text-destructive hover:bg-accent"
                >
                  Log out
                </button>
              </>
            ) : (
              <Button className="w-full" onClick={go(onLogin)}>
                Log in
              </Button>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}