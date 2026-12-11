"use client"

import * as React from "react"
import useSWR, { mutate as globalMutate } from "swr"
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
  return React.useCallback(
    async (values) => {
      const res = await api.post(`/strategies/${strategyId}/collections`, values)
      
      await globalMutate(
        (key) => typeof key === "string" && key.includes("/collections")
      )
      return res.data
    },
    [strategyId]
  )
}
export function useUpdateCollection(strategyId, collectionId) {
  return React.useCallback(
    async (payload) => {
      const res = await api.put(
        `/strategies/${strategyId}/collections/${collectionId}`,
        payload
      )
      await globalMutate(
        (key) => typeof key === "string" && key.includes("/collections")
      )
      return res.data
    },
    [strategyId, collectionId]
  )
}
export function useDeleteCollection() {
  return React.useCallback(async (strategyId, collectionId) => {
    await api.delete(`/strategies/${strategyId}/collections/${collectionId}`)
    
    // Globally refresh collections
    await globalMutate(
      (key) => typeof key === "string" && key.includes("/collections")
    )
  }, [])
}