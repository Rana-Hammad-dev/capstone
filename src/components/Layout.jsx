
import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/profile', label: 'Profile Settings' },
  { to: '/health', label: 'Health Check' },
  { to: '/motion-lab', label: 'Motion Lab' },
]

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">

          {/* Brand */}
          <NavLink
            to="/"
            className="group flex w-fit items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-lg font-extrabold text-white shadow-lg shadow-violet-600/20 transition duration-200 group-hover:scale-105">
              P
            </div>

            <div>
              <span className="block text-lg font-extrabold tracking-tight text-slate-900">
                Profile<span className="text-violet-600">Hub</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Personal Dashboard
              </span>
            </div>
          </NavLink>

          {/* Navigation */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 sm:px-4 sm:text-sm ${
                    isActive
                      ? 'bg-white text-violet-700 shadow-sm ring-1 ring-slate-200/70'
                      : 'text-slate-500 hover:bg-white/70 hover:text-slate-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>

      {/* Page Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-slate-700">
            Profile<span className="text-violet-600">Hub</span>
          </p>

          <p className="text-xs text-slate-400">
            Built with React · Designed for simplicity
          </p>

          <p className="text-xs font-medium text-slate-500">
            © {new Date().getFullYear()} ProfileHub
          </p>
        </div>
      </footer>
    </div>
  )
}
