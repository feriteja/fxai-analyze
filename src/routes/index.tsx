import { useState } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ForexChart, type ChartDataPoint } from '../components/ForexChart'
import { Watchlist } from '../components/Watchlist'
import { marked } from 'marked'
import { Sparkles, AlertTriangle } from 'lucide-react'
import { useAIAnalysis } from '../hooks/useAIAnalysis'
import { AnalysisSkeleton } from '../components/AnalysisSkeleton'

type DashboardSearch = {
  pair?: string
}

export const Route = createFileRoute('/')({
  component: Dashboard,
  validateSearch: (search: Record<string, unknown>): DashboardSearch => ({
    pair: typeof search.pair === 'string' ? search.pair : undefined,
  }),
})

function Dashboard() {
  const navigate = useNavigate({ from: Route.fullPath })
  const { pair } = Route.useSearch()
  const selectedPair = pair || 'EUR/USD'

  const [chartData, setChartData] = useState<ChartDataPoint[]>([])
  const { analysis, loading, error, generateAnalysis } = useAIAnalysis()

  const handleAnalyze = async () => {
    let textPrompt = `Analyze ${selectedPair} on the 1H timeframe.`
    if (chartData.length > 0) {
      const latestData = chartData[chartData.length - 1]
      const prices = chartData.map((d) => d.price)
      const high = Math.max(...prices)
      const low = Math.min(...prices)

      textPrompt = `Analyze ${selectedPair} on the 1H timeframe.
Current Price: ${latestData.price.toFixed(4)}.
Recent high: ${high.toFixed(4)}, Low: ${low.toFixed(4)}.`
    }
    generateAnalysis(textPrompt)
  }

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Market Overview</h1>
          <p className="text-slate-500">
            Welcome back, here is today's market analysis.
          </p>
        </div>
        <button
          onClick={handleAnalyze}
          disabled={loading || chartData.length === 0}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : `Analyze ${selectedPair}`}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Chart Area */}
        <div className="lg:col-span-8 xl:col-span-9">
          <ForexChart pair={selectedPair} onDataFetched={setChartData} />

          {/* Quick Stats Row */}
          <div className="grid grid-cols-3 gap-6 mt-6">
            {['Volatility', 'Volume', 'Sentiment'].map((stat) => (
              <div
                key={stat}
                className="bg-white p-4 rounded-xl border shadow-sm"
              >
                <p className="text-sm text-slate-500 mb-1">{stat}</p>
                <p className="text-xl font-bold">High</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Watchlist */}
        <div className="lg:col-span-4 xl:col-span-3">
          <Watchlist
            activePair={selectedPair}
            onPairSelect={(newPair) =>
              navigate({ search: (prev) => ({ ...prev, pair: newPair }) })
            }
          />
        </div>
      </div>

      {loading && <AnalysisSkeleton />}

      {error && (
        <div className="mt-8 bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg flex items-center gap-3">
          <AlertTriangle size={20} />
          <p>
            <span className="font-bold">Error:</span> {error}
          </p>
        </div>
      )}

      {analysis && !loading && (
        <div className="mt-8 bg-white p-6 rounded-xl border shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-3 mb-4 border-b pb-4">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
              <Sparkles size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              AI Market Analysis
            </h2>
          </div>
          <div
            className="prose prose-slate max-w-none text-slate-600 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: marked(analysis) as string }}
          />
        </div>
      )}
    </div>
  )
}
