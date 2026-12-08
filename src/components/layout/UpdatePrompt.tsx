import { useRegisterSW } from 'virtual:pwa-register/react'

/**
 * Avisos del service worker:
 * - La app quedó lista para usarse sin conexión.
 * - Hay una versión nueva: el docente decide cuándo actualizar.
 */
export function UpdatePrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW()

  if (!offlineReady && !needRefresh) return null

  const close = () => {
    setOfflineReady(false)
    setNeedRefresh(false)
  }

  return (
    <div className="fixed inset-x-4 bottom-20 z-20 mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-4 shadow-lg md:bottom-6">
      <p className="text-sm text-slate-700">
        {needRefresh
          ? 'Hay una versión nueva del cuaderno. Tus datos no se pierden al actualizar.'
          : 'El cuaderno quedó listo para usarse sin internet.'}
      </p>
      <div className="mt-3 flex justify-end gap-2">
        <button onClick={close} className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-100">
          {needRefresh ? 'Más tarde' : 'Entendido'}
        </button>
        {needRefresh && (
          <button
            onClick={() => void updateServiceWorker(true)}
            className="rounded-lg bg-brand-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-800"
          >
            Actualizar
          </button>
        )}
      </div>
    </div>
  )
}
