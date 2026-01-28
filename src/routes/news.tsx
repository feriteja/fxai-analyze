import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/news')({
  component: RouteComponent,
})

function RouteComponent() {
  // Mock news data - replace with API data later
  const newsItems = [
    {
      id: 1,
      title: 'Central Bank Announces Interest Rate Hike',
      source: 'Global Financial News',
      time: '2h ago',
    },
    {
      id: 2,
      title: 'EUR/USD Hits Two-Week High on Positive Economic Data',
      source: 'Forex Weekly',
      time: '5h ago',
    },
    {
      id: 3,
      title: 'Market Volatility Expected to Increase Ahead of NFP Report',
      source: 'Market Pulse',
      time: '1d ago',
    },
    {
      id: 4,
      title: 'Technical Analysis: Key Levels to Watch for GBP/JPY',
      source: 'ChartMaster',
      time: '2d ago',
    },
  ]

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Market News</h1>
        <p className="text-slate-500">
          Stay updated with the latest events affecting the forex market.
        </p>
      </header>
      <div className="space-y-6">
        {newsItems.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          >
            <h2 className="text-lg font-semibold text-slate-800">
              {item.title}
            </h2>
            <div className="flex items-center text-sm text-slate-500 mt-2">
              <span>{item.source}</span>
              <span className="mx-2">&bull;</span>
              <span>{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
