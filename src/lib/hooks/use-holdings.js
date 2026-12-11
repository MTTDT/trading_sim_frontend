"use client"

import * as React from "react"
import useSWR, { mutate as globalMutate } from "swr"
import { api } from "@/lib/api"

export function useHoldings(strategyId, collectionId) {
  const key =
    strategyId && collectionId
      ? `/strategies/${strategyId}/collections/${collectionId}/holdings`
      : null
  const { data, isLoading, error, mutate } = useSWR(key, (url) =>
    api.get(url).then((r) => r.data)
  )
  return { holdings: data ?? [], isLoading, error, refresh: mutate }
}

export function useAddHolding(strategyId, collectionId) {
  const key = strategyId && collectionId
    ? `/strategies/${strategyId}/collections/${collectionId}/holdings`
    : null

  return React.useCallback(
    async (values) => {
      const res = await api.post(
        `/strategies/${strategyId}/collections/${collectionId}/holdings`,
        values
      )
      await globalMutate(
        key,
        (currentHoldings) => {
          if (!currentHoldings) return [res.data]
          if (currentHoldings.some(h => h.id === res.data?.id)) {
            return currentHoldings
          }
          
          return [...currentHoldings, res.data].sort((a, b) => a.symbol.localeCompare(b.symbol))
        },
        false
      )
      await globalMutate(
        (k) => typeof k === "string" && k.includes("/holdings")
      )

      return res.data
    },
    [strategyId, collectionId, key]
  )
}
export function useUpdateHolding(strategyId, collectionId) {
  return React.useCallback(
    async (holdingId, payload) => {
      const base = `/strategies/${strategyId}/collections/${collectionId}/holdings`
      const res = await api.put(`${base}/${holdingId}`, payload)
      await globalMutate(base)
      return res.data
    },
    [strategyId, collectionId]
  )
}
export function useDeleteHolding(strategyId, collectionId) {
  const key = strategyId && collectionId
    ? `/strategies/${strategyId}/collections/${collectionId}/holdings`
    : null

  return React.useCallback(
    async (holdingId) => {
      await api.delete(
        `/strategies/${strategyId}/collections/${collectionId}/holdings/${holdingId}`
      )

      await globalMutate(
        key,
        (currentHoldings) => {
          if (!currentHoldings) return []
          return currentHoldings.filter((h) => h.id !== holdingId)
        },
        false
      )

      await globalMutate(
        (k) => typeof k === "string" && k.includes("/holdings")
      )
    },
    [strategyId, collectionId, key]
  )
}
export function useStocks() {
  const { data, isLoading } = useSWR("/stocks", (url) =>
    api.get(url).then((r) => r.data)
  )
  return { stocks: data ?? [], isLoading }
}