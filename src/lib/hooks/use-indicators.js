"use client"

import * as React from "react"
import useSWR, { mutate as globalMutate } from "swr"
import { api } from "@/lib/api"

const fetcher = (url) => api.get(url).then((r) => r.data)

// Built-in indicators plus the current user's own.
export function useIndicators() {
  const { data, isLoading, error, mutate } = useSWR("/indicators", fetcher)
  return { indicators: data ?? [], isLoading, error, refresh: mutate }
}

export function useCreateIndicator(userId) {
  return React.useCallback(
    async (payload) => {
      const res = await api.post("/indicators", { ...payload, user_id: userId })
      await globalMutate("/indicators")
      return res.data
    },
    [userId]
  )
}

// Indicators attached to one strategy (links, not definitions).
export function useStrategyIndicators(strategyId) {
  const key = strategyId ? `/strategies/${strategyId}/indicators` : null
  const { data, isLoading, error } = useSWR(key, fetcher)
  return { links: data ?? [], isLoading, error }
}

export function useAddStrategyIndicator(strategyId) {
  return React.useCallback(
    async (payload) => {
      const url = `/strategies/${strategyId}/indicators`
      const res = await api.post(url, payload)
      await globalMutate(url)
      return res.data
    },
    [strategyId]
  )
}

export function useRemoveStrategyIndicator(strategyId) {
  return React.useCallback(
    async (linkId) => {
      await api.delete(`/strategy-indicators/${linkId}`)
      await globalMutate(`/strategies/${strategyId}/indicators`)
    },
    [strategyId]
  )
}