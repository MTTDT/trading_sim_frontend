import axios from "axios"

let refreshing = null
const NO_RETRY = ["/auth/login", "/auth/register", "/auth/refresh"]

export const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
})

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const orig = err.config
    if (err.response?.status === 401 && !orig._retry && !NO_RETRY.some((p) => orig.url?.includes(p))) {
      orig._retry = true
      refreshing ??= api.post("/auth/refresh").finally(() => { refreshing = null })
      try {
        await refreshing
        return api(orig)
      } catch {
        /* refresh failed: fall through to the original 401 */
      }
    }
    return Promise.reject(err)
  }
)

export function errorMessage(err) {
  const status = err?.response?.status
  if (status === 401) return "Invalid email or password."
  if (status === 409) return "That email is already registered."

  const msg = err?.response?.data?.error
  if (typeof msg === "string" && msg) return msg

  return "Something went wrong. Please try again."
}