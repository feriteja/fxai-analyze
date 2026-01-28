import { useState, useMemo } from 'react'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ForexChart, type ChartDataPoint } from '../components/ForexChart'
import { Watchlist } from '../components/Watchlist'
import { marked } from 'marked'
import {
  Sparkles,
  Activity,
  TrendingUp,
  BarChart3,
  AlertTriangle,
} from 'lucide-react'
import { useAIAnalysis } from '../hooks/useAIAnalysis'
import { AnalysisSkeleton } from '../components/AnalysisSkeleton'

type AnalysisSearch = {
  pair?: string
}

export const Route = createFileRoute('/analysis')({
  component: Analysis,
  validateSearch: (search: Record<string, unknown>): AnalysisSearch => ({
    pair: typeof search.pair === 'string' ? search.pair : undefined,
  }),
})

function Analysis() {
  const navigate = useNavigate({ from: Route.fullPath })
  const { pair } = Route.useSearch()
  const selectedPair = pair || 'EUR/USD'

  const [chartData, setChartData] = useState<ChartDataPoint[]>([])
  const { analysis, loading, error, generateAnalysis } = useAIAnalysis()

  // Mock technical indicators based on pair (randomized for demo)
  // In a real app, you would calculate these from the chartData array
  const getIndicators = (pair: string) => {
    return {
      rsi: 45 + Math.random() * 20,
      macd: (Math.random() - 0.5) * 0.005,
      ma50: 1.085 + (Math.random() - 0.5) * 0.01,
      ma200: 1.08 + (Math.random() - 0.5) * 0.01,
    }
  }

  const indicators = useMemo(() => getIndicators(selectedPair), [selectedPair])

  const handleDeepAnalysis = async () => {
    const latestPrice =
      chartData.length > 0 ? chartData[chartData.length - 1].price : 0

    const prompt = `Perform a deep technical analysis for ${selectedPair}.
Current Price: ${latestPrice.toFixed(4)}
RSI (14): ${indicators.rsi.toFixed(2)}
MACD: ${indicators.macd.toFixed(5)}
50 SMA: ${indicators.ma50.toFixed(4)}
200 SMA: ${indicators.ma200.toFixed(4)}
Provide support and resistance levels, trend analysis, and a trading recommendation.`

    generateAnalysis(prompt)
  }

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Technical Analysis
        </h1>
        <p className="text-slate-500">
          Advanced charting and AI-powered market insights.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Chart and Indicators */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-6">
          {/* Chart */}
          <ForexChart pair={selectedPair} onDataFetched={setChartData} />

          {/* Technical Indicators Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 mb-2">
                <Activity size={16} />
                <span className="text-sm font-medium">RSI (14)</span>
              </div>
              <p
                className={`text-2xl font-bold ${indicators.rsi > 70 ? 'text-red-500' : indicators.rsi < 30 ? 'text-green-500' : 'text-slate-900'}`}
              >
                {indicators.rsi.toFixed(2)}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 mb-2">
                <BarChart3 size={16} />
                <span className="text-sm font-medium">MACD</span>
              </div>
              <p
                className={`text-2xl font-bold ${indicators.macd > 0 ? 'text-green-500' : 'text-red-500'}`}
              >
                {indicators.macd.toFixed(5)}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 mb-2">
                <TrendingUp size={16} />
                <span className="text-sm font-medium">50 SMA</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {indicators.ma50.toFixed(4)}
              </p>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm">
              <div className="flex items-center gap-2 text-slate-500 mb-2">
                <TrendingUp size={16} />
                <span className="text-sm font-medium">200 SMA</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {indicators.ma200.toFixed(4)}
              </p>
            </div>
          </div>

          {/* AI Analysis Section */}
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                  <Sparkles size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-900">
                  Deep Dive Analysis
                </h2>
              </div>
              <button
                onClick={handleDeepAnalysis}
                disabled={loading || chartData.length === 0}
                className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 font-medium"
              >
                {loading ? 'Analyzing...' : 'Generate Report'}
              </button>
            </div>

            {loading && (
              <div className="pt-6">
                <AnalysisSkeleton />
              </div>
            )}

            {error && (
              <div className="mt-6 bg-red-50 border border-red-200 text-red-800 p-4 rounded-lg flex items-center gap-3">
                <AlertTriangle size={20} />
                <p>
                  <span className="font-bold">Error:</span> {error}
                </p>
              </div>
            )}

            {analysis && !loading && (
              <div
                className="prose prose-slate max-w-none text-slate-600 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-500"
                dangerouslySetInnerHTML={{ __html: marked(analysis) as string }}
              />
            )}

            {!analysis && !loading && !error && (
              <div className="text-center py-12 text-slate-400 bg-slate-50 rounded-lg border border-dashed">
                <p>
                  Click "Generate Report" to get a comprehensive AI analysis of{' '}
                  {selectedPair}.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Watchlist */}
        <div className="lg:col-span-4 xl:col-span-3">
          <Watchlist
            activePair={selectedPair}
            onPairSelect={(newPair) =>
              navigate({ search: (prev) => ({ ...prev, pair: newPair }) })
            }
          />
        </div>
      </div>
    </div>
  )
}
