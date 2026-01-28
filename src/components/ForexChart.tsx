import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useEffect, useState } from 'react'
import { Card } from './ui/card'

export type ChartDataPoint = { time: string; price: number }

export function ForexChart({
  pair = 'EUR/USD',
  onDataFetched,
}: {
  pair?: string
  onDataFetched: (data: ChartDataPoint[]) => void
}) {
  const [data, setData] = useState<ChartDataPoint[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500))

        const mockData: ChartDataPoint[] = []
        let price = 1.085 // Default base

        if (pair === 'GBP/USD') price = 1.265
        if (pair === 'USD/JPY') price = 150.2
        if (pair === 'USD/CHF') price = 0.884
        if (pair === 'AUD/USD') price = 0.653

        const now = new Date()
        for (let i = 24; i >= 0; i--) {
          const time = new Date(now.getTime() - i * 60 * 60 * 1000)
          // Random walk simulation
          price = price * (1 + (Math.random() - 0.5) * 0.005)
          mockData.push({
            time: time.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            }),
            price: price,
          })
        }

        setData(mockData)
        onDataFetched(mockData)
      } catch (error) {
        console.error('Error fetching forex data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [pair, onDataFetched])

  return (
    <Card className="p-6 h-[500px] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold">{pair}</h2>
          <p className="text-sm text-muted-foreground">Live Market Data</p>
        </div>
        <div className="flex gap-2">
          {['1H', '4H', '1D', '1W'].map((tf) => (
            <button
              key={tf}
              className="px-3 py-1 text-sm border rounded hover:bg-slate-100"
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 w-full min-h-0">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <p>Loading chart data for {pair}...</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />
              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                dy={10}
              />
              <YAxis
                domain={['auto', 'auto']}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 12 }}
                dx={-10}
                tickFormatter={(value) => value.toFixed(4)}
              />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="price"
                stroke="#3b82f6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorPrice)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  )
}
