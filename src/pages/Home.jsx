
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="relative isolate mx-auto flex min-h-[75vh] max-w-6xl items-center justify-center overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-200/40 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-indigo-200/30 blur-3xl" />
      </div>

      <div className="w-full max-w-3xl text-center">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-violet-600" />
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700 sm:text-sm">
            Welcome to ProfileHub
          </span>
        </div>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          Manage your profile
          <span className="block bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
            with confidence.
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          Update your personal information, manage your profile, and check
          application health — all from one simple, secure dashboard.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/profile"
            className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
            Manage Profile
            <span className="ml-2" aria-hidden="true">→</span>
          </Link>

          <Link
            to="/health"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white/90 px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:bg-violet-50 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
            Check Health
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-5 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold text-slate-900">Your Profile</p>
            <p className="mt-1 text-sm text-slate-500">Keep your details updated</p>
          </div>

          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-5 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold text-slate-900">Simple Management</p>
            <p className="mt-1 text-sm text-slate-500">Manage information easily</p>
          </div>

          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-5 shadow-sm backdrop-blur">
            <p className="text-sm font-semibold text-slate-900">Health Status</p>
            <p className="mt-1 text-sm text-slate-500">Check application connectivity</p>
          </div>
        </div>
      </div>
    </section>
  )
}
