import { Link } from 'react-router'
import { useLiveQuery } from 'dexie-react-hooks'
import { useAuth } from '@/auth/context'
import { getCuaderno } from '@/db/database'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'

export function InicioPage() {
  const { perfil, userId } = useAuth()
  const online = useOnlineStatus()
  const pending = useLiveQuery(() => getCuaderno().changes.count(), [userId], 0)
  const saludo = perfil?.nombres ? `Hola, ${perfil.nombres.split(' ')[0]}` : 'Bienvenido a tu cuaderno'

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-slate-900">{saludo}</h1>
        <p className="mt-1 text-slate-600">
          Tus datos viven en este equipo y todo lo esencial funciona sin internet.
        </p>
      </header>

      {!online && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Estás trabajando con los datos de este equipo. Si trabajaste en otro dispositivo, súbelo
          desde allá y vuelve a abrir aquí con internet.
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2">
        <Card title="Cambios sin respaldar" value={String(pending)} hint="El respaldo llega en los hitos H9 y S2." />
        <Card title="Estado del proyecto" value="Hito H1" hint="Cuentas, perfil y sesión sin conexión." />
      </section>

      <Link
        to="/ajustes/diagnostico"
        className="inline-flex items-center rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-brand-800"
      >
        Abrir diagnóstico del equipo
      </Link>
    </div>
  )
}

function Card({ title, value, hint }: { title: string; value: string; hint: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-2xl font-semibold text-slate-900">{value}</p>
      <p className="mt-2 text-xs text-slate-500">{hint}</p>
    </div>
  )
}
