"use client"
 
import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FormField } from "@/components/auth/form-field"
import { useBacktest } from "@/lib/hooks/use-strategies"
import { useCollections } from "@/lib/hooks/use-collections"
import { errorMessage } from "@/lib/api"
 
const TIME_FRAMES = ["1mo", "3mo", "6mo", "1y", "2y", "5y"]
const BAR_SIZES = ["1d", "1wk"]
 
const selectClass =
  "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
 
const money = (v) =>
  v.toLocaleString(undefined, { style: "currency", currency: "USD" })
const pct = (v) => `${v >= 0 ? "+" : ""}${v.toFixed(2)}%`
 
function Stat({ label, value, tone }) {
  return (
    <div className="rounded-lg border p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className={`mt-1 text-lg font-semibold ${tone ?? ""}`}>{value}</p>
    </div>
  )
}
 
function EquityCurve({ values }) {
  if (values.length < 2) return null
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 100
      const y = 38 - ((v - min) / span) * 36
      return `${x},${y}`
    })
    .join(" ")
  return (
    <div className="rounded-lg border p-3">
      <p className="mb-2 text-xs text-muted-foreground">Equity curve</p>
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-32 w-full">
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
 
// Presentational: works for both owned and public strategies.
// `collections` is [{ id, name }], `run(params)` returns the backtest result.
export function BacktestDialogView({ collections, run, open, onOpenChange }) {
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState(null)
  const [result, setResult] = React.useState(null)
 
  async function handleSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const collectionId = String(data.get("collection_id") ?? "")
    if (!collectionId) {
      setError("Choose a collection to test.")
      return
    }
    setLoading(true)
    setError(null)
    try {
      setResult(
        await run({
          collection_id: collectionId,
          time_frame: String(data.get("time_frame")),
          bar_size: String(data.get("bar_size")),
        })
      )
    } catch (err) {
      setResult(null)
      setError(errorMessage(err))
    } finally {
      setLoading(false)
    }
  }
 
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Backtest</DialogTitle>
          <DialogDescription>
            Simulate this strategy on historical prices for the stocks in one
            collection.
          </DialogDescription>
        </DialogHeader>
 
        <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-3 sm:items-end">
          <div className="sm:col-span-3">
            <FormField id="bt-collection" label="Collection">
              <select
                id="bt-collection"
                name="collection_id"
                defaultValue={collections[0]?.id ?? ""}
                className={selectClass}
              >
                {collections.length === 0 ? (
                  <option value="">No collections yet</option>
                ) : (
                  collections.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))
                )}
              </select>
            </FormField>
          </div>
          <FormField id="bt-time-frame" label="Time frame">
            <select id="bt-time-frame" name="time_frame" defaultValue="1y" className={selectClass}>
              {TIME_FRAMES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </FormField>
          <FormField id="bt-bar-size" label="Bar size">
            <select id="bt-bar-size" name="bar_size" defaultValue="1d" className={selectClass}>
              {BAR_SIZES.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </FormField>
          <Button type="submit" disabled={loading || collections.length === 0}>
            {loading ? "Running..." : "Run backtest"}
          </Button>
        </form>
 
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
 
        {result ? (
          <div className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <Stat label="Initial capital" value={money(result.initial_capital)} />
              <Stat label="Final equity" value={money(result.final_equity)} />
              <Stat
                label="Total return"
                value={pct(result.total_return_pct)}
                tone={result.total_return_pct >= 0 ? "text-green-600" : "text-destructive"}
              />
              <Stat label="Max drawdown" value={`${result.max_drawdown_pct.toFixed(2)}%`} />
              <Stat label="Trades" value={result.trade_count} />
              <Stat label="Win rate" value={`${result.win_rate_pct.toFixed(1)}%`} />
            </div>
 
            <EquityCurve values={result.equity_curve} />
 
            {result.trades.length ? (
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="text-left text-xs text-muted-foreground">
                    <tr>
                      <th className="px-3 py-2">Symbol</th>
                      <th className="px-3 py-2">Entry</th>
                      <th className="px-3 py-2">Exit</th>
                      <th className="px-3 py-2">Shares</th>
                      <th className="px-3 py-2">P&amp;L</th>
                      <th className="px-3 py-2">Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.trades.map((t, i) => (
                      <tr key={i} className="border-t">
                        <td className="px-3 py-2 font-medium">{t.symbol}</td>
                        <td className="px-3 py-2">{t.entry_price.toFixed(2)}</td>
                        <td className="px-3 py-2">{t.exit_price.toFixed(2)}</td>
                        <td className="px-3 py-2">{t.shares.toFixed(2)}</td>
                        <td
                          className={`px-3 py-2 ${t.pnl >= 0 ? "text-green-600" : "text-destructive"}`}
                        >
                          {money(t.pnl)}
                        </td>
                        <td className="px-3 py-2 text-muted-foreground">
                          {t.reason.replaceAll("_", " ")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No trades were made in this period.
              </p>
            )}
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
 
export function BacktestDialog({ strategyId, open, onOpenChange }) {
  const run = useBacktest(strategyId)
  const { collections } = useCollections(strategyId)
  return (
    <BacktestDialogView
      collections={collections}
      run={run}
      open={open}
      onOpenChange={onOpenChange}
    />
  )
}
 