"use client"

import * as React from "react"
import useSWR, { mutate as globalMutate } from "swr"
import { api } from "@/lib/api"

export function useUsers() {
  const { data, isLoading, error, mutate } = useSWR("/users", (url) =>
    api.get(url).then((r) => r.data)
  )
  return { users: data ?? [], isLoading, error, refresh: mutate }
}

export function useDeleteUser() {
  return React.useCallback(async (userId) => {
    await api.delete(`/users/${userId}`)
    // Refresh the user list after deletion
    await globalMutate("/users")
  }, [])
}