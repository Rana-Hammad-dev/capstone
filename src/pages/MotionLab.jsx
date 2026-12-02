
import LifecycleButton from '../components/LifecycleButton'

const demos = [
  {
    title: 'Success Simulation',
    description: 'Simulates a successful message delivery.',
    mode: 'success',
    label: 'Send successfully',
    tag: 'Guaranteed success',
  },
  {
    title: 'Error Simulation',
    description: 'Simulates a failed request with retry feedback.',
    mode: 'error',
    label: 'Trigger error',
    tag: 'Guaranteed failure',
  },
  {
    title: 'Random Simulation',
    description: 'Random delay with a 20% chance of failure.',
    mode: 'random',
    label: 'Send message',
    tag: '80% success · 20% failure',
  },
]

export default function MotionLab() {
  return (
    <div className="mx-auto max-w-5xl space-y-10">
      {/* Page heading */}
      <header className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
          <span className="h-2 w-2 rounded-full bg-violet-500" />
          FRONTEND AI · FINAL ASSIGNMENT
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Motion Lab
        </h1>

        <p className="max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
          Explore interactive button animations that communicate every
          stage of an action, from the first click to the final result.
        </p>
      </header>

      {/* Lifecycle overview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            Button lifecycle
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Every interaction communicates meaningful feedback.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['Idle', 'Hover / Focus', 'Active', 'Loading', 'Success / Error'].map(
            (state, index) => (
              <div key={state} className="flex items-center gap-2">
                <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700">
                  {state}
                </span>

                {index !== 4 && (
                  <span className="text-slate-300" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            ),
          )}
        </div>
      </section>

      {/* Interactive demos */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Interactive demonstrations
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Click any button to experience its complete lifecycle.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {demos.map((demo) => (
            <article
              key={demo.mode}
              className="flex flex-col justify-between gap-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-violet-600">
                  {demo.tag}
                </span>

                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  {demo.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {demo.description}
                </p>
              </div>

              <div>
                <LifecycleButton
                  mode={demo.mode}
                  label={demo.label}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Motion documentation */}
      <section className="rounded-2xl border border-violet-100 bg-violet-50/60 p-6 sm:p-7">
        <h2 className="text-lg font-bold text-slate-900">
          Motion design decisions
        </h2>

        <p className="mt-3 text-sm leading-7 text-slate-600">
          Short transitions of 180–220ms provide responsive hover and
          active feedback without making interactions feel sluggish.
          Success and error animations use approximately 350–400ms
          to make the outcome noticeable without delaying the user.
          The loading spinner rotates continuously at 700ms per cycle.
          Transform and opacity are prioritized to avoid unnecessary
          layout recalculations. Reduced-motion preferences disable
          animations and transitions while preserving visual state feedback.
        </p>
      </section>
    </div>
  )
}
