import { Card } from './ui/card'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { useEffect, useState } from 'react'

const initialPairs = [
  { symbol: 'EUR/USD', price: 0, change: 0, up: true },
  { symbol: 'GBP/USD', price: 0, change: 0, up: false },
  { symbol: 'USD/JPY', price: 0, change: 0, up: true },
  { symbol: 'USD/CHF', price: 0, change: 0, up: false },
  { symbol: 'AUD/USD', price: 0, change: 0, up: true },
]

type WatchlistPair = {
  symbol: string
  price: number
  change: number
  up: boolean
}

export function Watchlist({
  activePair,
  onPairSelect,
}: {
  activePair: string
  onPairSelect: (pair: string) => void
}) {
  const [pairs, setPairs] = useState<WatchlistPair[]>(initialPairs)

  useEffect(() => {
    // Initial mock data setup
    const generateMockData = () => {
      return initialPairs.map((pair) => {
        let basePrice = 1.0
        if (pair.symbol === 'EUR/USD') basePrice = 1.089
        if (pair.symbol === 'GBP/USD') basePrice = 1.265
        if (pair.symbol === 'USD/JPY') basePrice = 150.2
        if (pair.symbol === 'USD/CHF') basePrice = 0.884
        if (pair.symbol === 'AUD/USD') basePrice = 0.653

        const randomVariation = (Math.random() - 0.5) * 0.01
        const price = basePrice + randomVariation
        const change = (Math.random() - 0.5) * 0.5

        return {
          ...pair,
          price,
          change: parseFloat(change.toFixed(2)),
          up: change >= 0,
        }
      })
    }

    setPairs(generateMockData())

    // Simulate live updates
    const interval = setInterval(() => {
      setPairs((currentPairs) =>
        currentPairs.map((pair) => {
          const changePercent = (Math.random() - 0.5) * 0.001
          const newPrice = pair.price * (1 + changePercent)
          const newChange = pair.change + (Math.random() - 0.5) * 0.1

          return {
            ...pair,
            price: newPrice,
            change: parseFloat(newChange.toFixed(2)),
            up: newChange >= 0,
          }
        }),
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <Card className="h-full">
      <div className="p-4 border-b">
        <h3 className="font-semibold">Watchlist</h3>
      </div>
      <div className="divide-y">
        {pairs.map((pair) => (
          <div
            key={pair.symbol}
            onClick={() => onPairSelect(pair.symbol)}
            className={`p-4 flex justify-between items-center cursor-pointer transition-colors ${
              activePair === pair.symbol ? 'bg-blue-50' : 'hover:bg-slate-50'
            }`}
          >
            <div>
              <p
                className={`font-bold text-sm ${
                  activePair === pair.symbol ? 'text-blue-600' : ''
                }`}
              >
                {pair.symbol}
              </p>
              <p className="text-xs text-slate-500">Forex</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-sm">
                {pair.price > 0 ? pair.price.toFixed(4) : '...'}
              </p>
              <div
                className={`flex items-center justify-end text-xs ${
                  pair.up ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {pair.price > 0 && (
                  <>
                    {pair.up ? (
                      <TrendingUp size={12} className="mr-1" />
                    ) : (
                      <TrendingDown size={12} className="mr-1" />
                    )}
                    {pair.change > 0 ? '+' : ''}
                    {pair.change}%
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
