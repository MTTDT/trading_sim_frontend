"use client"

import * as React from "react"
import useSWR from "swr"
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

export function useStocks() {
  const { data, isLoading } = useSWR("/stocks", (url) =>
    api.get(url).then((r) => r.data)
  )
  return { stocks: data ?? [], isLoading }
}