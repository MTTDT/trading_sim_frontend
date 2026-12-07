"use client"

import * as React from "react"
import useSWR from "swr"
import { api } from "@/lib/api"

export function useUserStrategies(userId) {
  const key = userId ? `/users/${userId}/strategies` : null
  const { data, isLoading, error, mutate } = useSWR(key, (url) =>
    api.get(url).then((r) => r.data)
  )
  return { strategies: data ?? [], isLoading, error, refresh: mutate }
}

export function useStrategy(strategyId) {
  const key = strategyId ? `/strategies/${strategyId}` : null
  const { data, isLoading, error } = useSWR(key, (url) =>
    api.get(url).then((r) => r.data)
  )
  return { strategy: data ?? null, isLoading, error }
}

export function useCreateStrategy(userId) {
  const { mutate } = useSWR(
    userId ? `/users/${userId}/strategies` : null
  )
  return React.useCallback(
    async (payload) => {
      const res = await api.post("/strategies", { ...payload, user_id: userId })
      await mutate()
      return res.data
    },
    [userId, mutate]
  )
}