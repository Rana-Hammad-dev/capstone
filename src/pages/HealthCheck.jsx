
import { useEffect, useState } from 'react'

export default function HealthCheck() {
  const [result, setResult] = useState({
    status: 'loading',
    data: null,
    error: null,
  })

  useEffect(() => {
    async function checkHealth() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos/1',
        )

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`)
        }

        const data = await response.json()

        setResult({ status: 'success', data, error: null })
      } catch (error) {
        setResult({
          status: 'error',
          data: null,
          error: error.message,
        })
      }
    }

    checkHealth()
  }, [])

  const isLoading = result.status === 'loading'
  const isSuccess = result.status === 'success'
  const isError = result.status === 'error'

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5">
          <span className="h-2 w-2 rounded-full bg-violet-600" />
          <span className="text-xs font-bold uppercase tracking-wider text-violet-700">
            System Monitoring
          </span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Health Check
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
          Monitor application connectivity and inspect the response returned
          by the external API.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h2 className="font-bold text-slate-900">API Connection</h2>
            <p className="mt-1 text-sm text-slate-500">
              JSONPlaceholder · /todos/1
            </p>
          </div>

          {isLoading && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-amber-500" />
              Checking
            </span>
          )}

          {isSuccess && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Connected
            </span>
          )}

          {isError && (
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">
              <span className="h-2 w-2 rounded-full bg-red-500" />
              Failed
            </span>
          )}
        </div>

        <div className="p-5 sm:p-7">
          {isLoading && (
            <div role="status" className="flex flex-col items-center py-12 text-center">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />
              <p className="mt-5 font-semibold text-slate-800">
                Fetching health-check data
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Please wait while we connect to the API.
              </p>
            </div>
          )}

          {isSuccess && (
            <div>
              <div className="mb-6 rounded-xl border border-emerald-100 bg-emerald-50/70 p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    ✓
                  </div>
                  <div>
                    <p className="font-bold text-emerald-800">
                      API connection successful
                    </p>
                    <p className="mt-1 text-sm leading-6 text-emerald-700">
                      The request completed successfully and data was received.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-sm font-bold text-slate-800">
                  Response Data
                </h3>
                <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500">
                  JSON
                </span>
              </div>

              <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs leading-6 text-emerald-300 sm:p-5 sm:text-sm">
                {JSON.stringify(result.data, null, 2)}
              </pre>
            </div>
          )}

          {isError && (
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-5">
              <p className="font-bold text-red-800">
                Health check failed
              </p>
              <p className="mt-2 break-words text-sm leading-6 text-red-700">
                {result.error}
              </p>
            </div>
          )}
        </div>
      </div>

      <p className="mt-5 text-center text-xs leading-5 text-slate-400">
        This check demonstrates external API connectivity, not backend server health.
      </p>
    </section>
  )
}
