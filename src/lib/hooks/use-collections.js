"use client"

import * as React from "react"
import useSWR from "swr"
import { api } from "@/lib/api"

export function useCollections(strategyId) {
  const key = strategyId ? `/strategies/${strategyId}/collections` : null
  const { data, isLoading, error, mutate } = useSWR(key, (url) =>
    api.get(url).then((r) => r.data)
  )
  return { collections: data ?? [], isLoading, error, refresh: mutate }
}

export function useCollection(strategyId, collectionId) {
  const key =
    strategyId && collectionId
      ? `/strategies/${strategyId}/collections/${collectionId}`
      : null
  const { data, isLoading, error } = useSWR(key, (url) =>
    api.get(url).then((r) => r.data)
  )
  return { collection: data ?? null, isLoading, error }
}

export function useCreateCollection(strategyId) {
  const { mutate } = useSWR(
    strategyId ? `/strategies/${strategyId}/collections` : null
  )
  return React.useCallback(
    async (values) => {
      const res = await api.post(`/strategies/${strategyId}/collections`, values)
      await mutate()
      return res.data
    },
    [strategyId, mutate]
  )
}