import { Sparkles } from 'lucide-react'

export function AnalysisSkeleton() {
  return (
    <div className="mt-8 bg-white p-6 rounded-xl border shadow-sm">
      <div className="flex items-center gap-3 mb-4 border-b pb-4">
        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
          <Sparkles size={20} />
        </div>
        <h2 className="text-xl font-bold text-slate-900">AI Market Analysis</h2>
      </div>
      <div className="space-y-4 animate-pulse">
        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
        <div className="h-4 bg-slate-200 rounded w-full"></div>
        <div className="h-4 bg-slate-200 rounded w-5/6"></div>
      </div>
    </div>
  )
}
