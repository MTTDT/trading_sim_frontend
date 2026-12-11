"use client"

import * as React from "react"
import useSWR, { mutate as globalMutate } from "swr"
import { api } from "@/lib/api"

const fetcher = (url) => api.get(url).then((r) => r.data)

function filterQuery({ search, page, pageLength } = {}) {
  const p = new URLSearchParams()
  if (search) p.set("search", search)
  if (page) p.set("page", String(page))
  if (pageLength) p.set("page_length", String(pageLength))
  const q = p.toString()
  return q ? `?${q}` : ""
}

export function useUserStrategies(userId, filter) {
  const key = userId ? `/users/${userId}/strategies${filterQuery(filter)}` : null
  const { data, isLoading, error, mutate } = useSWR(key, fetcher, {
    keepPreviousData: true,
  })
  return { strategies: data ?? [], isLoading, error, refresh: mutate }
}

export function useStrategy(strategyId) {
  const key = strategyId ? `/strategies/${strategyId}` : null
  const { data, isLoading, error } = useSWR(key, fetcher)
  return { strategy: data ?? null, isLoading, error }
}

export function useCreateStrategy(userId) {
  return React.useCallback(
    async (payload) => {
      const res = await api.post("/strategies", { ...payload, user_id: userId })
      await globalMutate(
        (key) => typeof key === "string" && key.includes("/strategies")
      )
      return res.data
    },
    [userId]
  )
}

export function useUpdateStrategy(strategyId) {
  return React.useCallback(
    async (payload) => {
      const res = await api.put(`/strategies/${strategyId}`, payload)
      await globalMutate(
        (key) => typeof key === "string" && key.includes("/strategies")
      )
      return res.data
    },
    [strategyId]
  )
}

export function useDeleteStrategy() {
  return React.useCallback(async (strategyId) => {
    await api.delete(`/strategies/${strategyId}`)
    await globalMutate(
      (key) => typeof key === "string" && key.includes("/strategies")
    )
  }, [])
}

export function useBacktest(strategyId) {
  return React.useCallback(
    async (params) => {
      const res = await api.post(`/strategies/${strategyId}/test`, params)
      return res.data
    },
    [strategyId]
  )
}

export function usePublicStrategies(filter) {
  const key = `/strategies/public${filterQuery(filter)}`
  const { data, isLoading, error, mutate } = useSWR(key, fetcher, {
    keepPreviousData: true,
  })
  return { strategies: data ?? [], isLoading, error, refresh: mutate }
}

export function useCopyStrategy() {
  return React.useCallback(async (strategyId) => {
    const res = await api.post(`/strategies/${strategyId}/copy`)
    await globalMutate(
      (key) => typeof key === "string" && key.includes("/strategies")
    )
    return res.data
  }, [])
}

export function useUnpublishStrategy() {
  return React.useCallback(async (strategyId) => {
    await api.post(`/strategies/${strategyId}/unpublish`)
    await globalMutate(
      (key) => typeof key === "string" && key.includes("/strategies")
    )
  }, [])
}