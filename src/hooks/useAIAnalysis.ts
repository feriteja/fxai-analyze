import { useState } from 'react'

export function useAIAnalysis() {
  const [analysis, setAnalysis] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const generateAnalysis = async (prompt: string) => {
    setLoading(true)
    setError(null)
    setAnalysis(null) // Clear previous analysis
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/analyze`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: prompt }),
        },
      )

      if (!response.ok) {
        throw new Error('Network response was not ok')
      }

      const data = await response.json()
      setAnalysis(data.insight || JSON.stringify(data, null, 2))
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'An unknown error occurred'
      console.error('Analysis failed:', errorMessage)
      setError(`Failed to fetch analysis: ${errorMessage}`)
    } finally {
      setLoading(false)
    }
  }

  return { analysis, loading, error, generateAnalysis }
}
