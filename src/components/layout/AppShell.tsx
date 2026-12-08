import { NavLink, Outlet } from 'react-router'
import { NAV_ITEMS } from './nav'
import { ConnectionBadge } from './ConnectionBadge'
import { UpdatePrompt } from './UpdatePrompt'

/**
 * Estructura general:
 * - PC y tablet horizontal: barra lateral.
 * - Celular: barra superior y navegación inferior al alcance del pulgar.
 */
export function AppShell() {
  return (
    <div className="flex min-h-dvh">
      {/* Barra lateral (md en adelante) */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
        <div className="flex h-16 items-center gap-2 px-5">
          <img src="/icons/favicon.svg" alt="" className="size-8" />
          <span className="text-lg font-semibold text-brand-800">Cuaderno</span>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-2">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive ? 'bg-brand-50 text-brand-800' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`
              }
            >
              <Icon className="size-5" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-slate-200 p-4">
          <ConnectionBadge />
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Barra superior (celular) */}
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur md:hidden">
          <div className="flex items-center gap-2">
            <img src="/icons/favicon.svg" alt="" className="size-7" />
            <span className="font-semibold text-brand-800">Cuaderno</span>
          </div>
          <ConnectionBadge compact />
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-4 pb-24 md:px-8 md:pt-8 md:pb-8">
          <Outlet />
        </main>

        {/* Navegación inferior (celular) */}
        <nav className="fixed inset-x-0 bottom-0 z-10 grid grid-cols-5 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden">
          {NAV_ITEMS.filter((i) => i.mobile).map(({ to, short, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${
                  isActive ? 'text-brand-700' : 'text-slate-500'
                }`
              }
            >
              <Icon className="size-6" />
              {short}
            </NavLink>
          ))}
        </nav>
      </div>

      <UpdatePrompt />
    </div>
  )
}
