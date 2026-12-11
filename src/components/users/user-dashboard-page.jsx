import * as React from "react"
import { Button } from "@/components/ui/button"
import { useUsers, useDeleteUser } from "@/lib/hooks/use-users"

export function UserDashboardPage({ currentUser }) {
  const { users, isLoading, error } = useUsers()
  const deleteUser = useDeleteUser()
  const [deletingId, setDeletingId] = React.useState(null)
  const [actionError, setActionError] = React.useState(null)

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete user ${name}? This will delete all their strategies and data.`)) {
      return
    }

    setActionError(null)
    setDeletingId(id)
    try {
      await deleteUser(id)
    } catch (e) {
      setActionError(e?.response?.data?.message || e?.message || "Failed to delete user.")
    } finally {
      setDeletingId(null)
    }
  }

  if (isLoading) return <main className="p-10 text-center text-muted-foreground">Loading users...</main>
  if (error) return <main className="p-10 text-center text-destructive">Failed to load users: {error?.message}</main>

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">User Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage all registered users in the system.
        </p>
      </div>

      {actionError && (
        <div className="mb-4 rounded-md bg-destructive/15 p-3 text-sm text-destructive">
          {actionError}
        </div>
      )}

      <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-muted/30">
                <td className="px-4 py-3">{u.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{u.email}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-semibold">
                    {u.role || "User"}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Button
                    variant="destructive"
                    size="sm"
                    disabled={deletingId === u.id || u.id === currentUser?.id}
                    onClick={() => handleDelete(u.id, u.name)}
                    title={u.id === currentUser?.id ? "You cannot delete yourself" : "Delete user"}
                  >
                    {deletingId === u.id ? "Deleting..." : "Delete"}
                  </Button>
                </td>
              </tr>
            ))}
            
            {users.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  )
}