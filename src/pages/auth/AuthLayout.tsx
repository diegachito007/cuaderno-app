import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/auth/context'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { PantallaCarga } from '@/components/PantallaCarga'
import { Aviso } from '@/components/ui'

/** Marco de las pantallas públicas (ingresar, registro, recuperar). */
export function AuthLayout() {
  const { estado, modoLocal } = useAuth()
  const online = useOnlineStatus()

  if (estado === 'cargando') return <PantallaCarga />
  if (estado === 'con-sesion' || modoLocal) return <Navigate to="/" replace />

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-gradient-to-b from-brand-50 to-slate-50 px-4 py-10">
      <div className="mb-6 flex flex-col items-center gap-2">
        <img src="/icons/favicon.svg" alt="" className="size-14" />
        <span className="text-xl font-semibold text-brand-800">Cuaderno Docente</span>
      </div>
      <div className="w-full max-w-sm space-y-4">
        {!online && (
          <Aviso tono="aviso">
            Necesitas internet para ingresar o registrarte. Después, el cuaderno funciona sin conexión.
          </Aviso>
        )}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
