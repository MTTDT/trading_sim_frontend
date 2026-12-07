"use client"

import * as React from "react"
import useSWR from "swr"
import { api } from "@/lib/api"

export function useStocks() {
  const { data, isLoading, mutate } = useSWR("/stocks", (url) =>
    api.get(url).then((r) => r.data)
  )
  return { stocks: data ?? [], isLoading, refresh: mutate }
}

export function useCollectionHoldings(strategyId, collectionId) {
  const key =
    strategyId && collectionId
      ? `/strategies/${strategyId}/collections/${collectionId}/holdings`
      : null
  const { data, isLoading, mutate } = useSWR(key, (url) =>
    api.get(url).then((r) => r.data)
  )
  return { holdings: data ?? [], isLoading, refresh: mutate }
}

export function useAddHolding(strategyId, collectionId) {
  const { mutate } = useSWR(
    strategyId && collectionId
      ? `/strategies/${strategyId}/collections/${collectionId}/holdings`
      : null
  )
  return React.useCallback(
    async (values) => {
      const res = await api.post(
        `/strategies/${strategyId}/collections/${collectionId}/holdings`,
        values
      )
      await mutate()
      return res.data
    },
    [strategyId, collectionId, mutate]
  )
}

export function useRemoveHolding(strategyId, collectionId) {
  const { mutate } = useSWR(
    strategyId && collectionId
      ? `/strategies/${strategyId}/collections/${collectionId}/holdings`
      : null
  )
  return React.useCallback(
    async (holdingId) => {
      await api.delete(
        `/strategies/${strategyId}/collections/${collectionId}/holdings/${holdingId}`
      )
      await mutate()
    },
    [strategyId, collectionId, mutate]
  )
}