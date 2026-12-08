import { useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '@/auth/context'
import { nombreVisible } from '@/auth/perfil'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { Aviso, Boton } from '@/components/ui'

export function AjustesPage() {
  const { perfil, user, modoLocal, cerrarSesion } = useAuth()
  const online = useOnlineStatus()
  const [confirmando, setConfirmando] = useState(false)
  const [cerrando, setCerrando] = useState(false)

  const salir = async () => {
    setCerrando(true)
    await cerrarSesion()
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Ajustes</h1>

      {!modoLocal && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Sesión iniciada como</p>
          <p className="font-medium text-slate-900">{nombreVisible(perfil, user?.email)}</p>
          <p className="text-sm text-slate-500">{perfil?.correo || user?.email}</p>
        </div>
      )}

      <ul className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {!modoLocal && <Item to="/ajustes/perfil" title="Mi perfil" desc="Nombres y apellidos." />}
        <Item to="/reportes" title="Reportes" desc="Cierre de periodo, PDF y hoja de transcripción." />
        <Item to="/ajustes/diagnostico" title="Diagnóstico del equipo" desc="Conexión, almacenamiento y base local." />
      </ul>

      {!modoLocal && (
        <div className="space-y-3">
          {!confirmando ? (
            <Boton variante="secundario" onClick={() => setConfirmando(true)}>
              Cerrar sesión
            </Boton>
          ) : (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-sm text-slate-700">
                Tus datos se quedan guardados en este equipo y volverás a verlos al ingresar con esta misma cuenta.
              </p>
              {!online && (
                <Aviso tono="aviso">
                  No tienes internet: para volver a ingresar necesitarás conexión.
                </Aviso>
              )}
              <div className="flex gap-2">
                <Boton variante="secundario" onClick={() => setConfirmando(false)}>
                  Cancelar
                </Boton>
                <Boton variante="peligro" cargando={cerrando} onClick={() => void salir()}>
                  Cerrar sesión
                </Boton>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function Item({ to, title, desc }: { to: string; title: string; desc: string }) {
  return (
    <li>
      <Link to={to} className="block px-5 py-4 hover:bg-slate-50">
        <p className="font-medium text-slate-900">{title}</p>
        <p className="text-sm text-slate-500">{desc}</p>
      </Link>
    </li>
  )
}
