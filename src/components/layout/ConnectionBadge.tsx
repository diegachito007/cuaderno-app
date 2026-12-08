import { useOnlineStatus } from '@/hooks/useOnlineStatus'

/** Indica si hay conexión. Sin internet la app sigue funcionando con los datos de este equipo. */
export function ConnectionBadge({ compact = false }: { compact?: boolean }) {
  const online = useOnlineStatus()

  return (
    <span
      role="status"
      title={online ? 'Con conexión' : 'Sin conexión: trabajando con los datos de este equipo'}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        online ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800'
      }`}
    >
      <span className={`size-2 rounded-full ${online ? 'bg-emerald-500' : 'bg-amber-500'}`} />
      {compact ? (online ? 'En línea' : 'Sin conexión') : online ? 'Con conexión' : 'Sin conexión (modo local)'}
    </span>
  )
}
