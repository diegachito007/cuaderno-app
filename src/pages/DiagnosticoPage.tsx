import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { equipoDb, getCuaderno } from '@/db/database'
import { useAuth } from '@/auth/context'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { formatBytes, getStorageStatus, isInstalledApp, requestPersistentStorage, type StorageStatus } from '@/lib/storage'
import { isSupabaseConfigured } from '@/lib/supabase'

/**
 * Pantalla de prueba de los hitos H0 y H1. Permite comprobar en cada equipo:
 * que la app abre sin internet, que la base local persiste entre aperturas,
 * que el navegador concedió almacenamiento persistente y qué cuaderno está abierto.
 */
export function DiagnosticoPage() {
  const online = useOnlineStatus()
  const { userId, user } = useAuth()
  const [storage, setStorage] = useState<StorageStatus | null>(null)

  const meta = useLiveQuery(async () => {
    const rows = await equipoDb.meta.toArray()
    return Object.fromEntries(rows.map((r) => [r.key, r.value]))
  })
  const pending = useLiveQuery(() => getCuaderno().changes.count(), [userId], 0)

  useEffect(() => {
    void getStorageStatus().then(setStorage)
  }, [])

  const askPersist = async () => {
    await requestPersistentStorage()
    setStorage(await getStorageStatus())
  }

  const lastOpen = typeof meta?.lastOpenAt === 'number' ? new Date(meta.lastOpenAt).toLocaleString('es-EC') : '—'

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Diagnóstico del equipo</h1>

      <dl className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <Row label="Conexión" value={online ? 'Con conexión' : 'Sin conexión'} ok={online} />
        <Row label="App instalada" value={isInstalledApp() ? 'Sí' : 'No (abierta en el navegador)'} ok={isInstalledApp()} />
        <Row
          label="Almacenamiento persistente"
          value={storage ? (storage.persisted ? 'Concedido' : 'No concedido') : '…'}
          ok={storage?.persisted}
        />
        <Row
          label="Espacio usado"
          value={storage ? `${formatBytes(storage.usageBytes)} de ${formatBytes(storage.quotaBytes)}` : '…'}
        />
        <Row label="Identificador del equipo" value={String(meta?.deviceId ?? '…')} mono />
        <Row label="Aperturas de la app en este equipo" value={String(meta?.appOpens ?? '…')} />
        <Row label="Última apertura" value={lastOpen} />
        <Row label="Cuenta" value={user?.email ?? (userId === 'local' ? 'Modo solo local' : '—')} />
        <Row label="Cuaderno abierto" value={userId ? `cuaderno-u-${userId}` : '—'} mono />
        <Row label="Cambios sin respaldar" value={String(pending)} />
        <Row
          label="Servidor (Supabase)"
          value={isSupabaseConfigured ? 'Configurado' : 'Sin configurar (modo solo local)'}
          ok={isSupabaseConfigured}
        />
      </dl>

      {storage && !storage.persisted && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <p>
            El navegador podría borrar los datos de este equipo si le falta espacio. Instala la app en la
            pantalla de inicio y vuelve a intentarlo.
          </p>
          <button
            onClick={() => void askPersist()}
            className="mt-3 rounded-lg bg-amber-600 px-3 py-1.5 font-medium text-white hover:bg-amber-700"
          >
            Pedir almacenamiento persistente
          </button>
        </div>
      )}

      <section className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
        <h2 className="font-medium text-slate-900">Cómo probar sin conexión</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5">
          <li>Ingresa con tu cuenta con internet e instala la app en la pantalla de inicio.</li>
          <li>Activa el modo avión y ciérrala por completo.</li>
          <li>Ábrela de nuevo: debe entrar directo a tu cuaderno, sin pedir contraseña.</li>
          <li>El identificador del equipo y el cuaderno abierto no deben cambiar.</li>
        </ol>
      </section>
    </div>
  )
}

function Row({ label, value, ok, mono }: { label: string; value: string; ok?: boolean; mono?: boolean }) {
  return (
    <div className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className={`text-sm font-medium text-slate-900 ${mono ? 'font-mono text-xs break-all' : ''}`}>
        {ok !== undefined && (
          <span className={`mr-2 inline-block size-2 rounded-full ${ok ? 'bg-emerald-500' : 'bg-amber-500'}`} />
        )}
        {value}
      </dd>
    </div>
  )
}
