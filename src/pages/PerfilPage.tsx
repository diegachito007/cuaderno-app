import { useEffect, useState, type FormEvent } from 'react'
import { useAuth } from '@/auth/context'
import { actualizarPerfil } from '@/auth/perfil'
import { mensajeDeError } from '@/auth/errores'
import { getCuaderno } from '@/db/database'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { Aviso, Boton, Campo } from '@/components/ui'

export function PerfilPage() {
  const { user, userId, perfil, setPerfil, modoLocal } = useAuth()
  const online = useOnlineStatus()

  const [nombres, setNombres] = useState(perfil?.nombres ?? '')
  const [apellidos, setApellidos] = useState(perfil?.apellidos ?? '')
  const [mensaje, setMensaje] = useState<{ tono: 'exito' | 'error'; texto: string } | null>(null)
  const [guardando, setGuardando] = useState(false)

  // Cuando el perfil llega del servidor, llena el formulario.
  useEffect(() => {
    setNombres(perfil?.nombres ?? '')
    setApellidos(perfil?.apellidos ?? '')
  }, [perfil])

  if (modoLocal) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-slate-900">Mi perfil</h1>
        <Aviso tono="aviso">Modo solo local: configura Supabase para tener una cuenta.</Aviso>
      </div>
    )
  }

  const guardar = async (e: FormEvent) => {
    e.preventDefault()
    setMensaje(null)
    if (!nombres.trim() || !apellidos.trim()) {
      return setMensaje({ tono: 'error', texto: 'Escribe tus nombres y apellidos.' })
    }
    setGuardando(true)
    try {
      const nuevo = await actualizarPerfil(getCuaderno(), userId!, { nombres, apellidos })
      setPerfil(nuevo)
      setMensaje({ tono: 'exito', texto: 'Perfil actualizado.' })
    } catch (err) {
      setMensaje({ tono: 'error', texto: mensajeDeError(err) })
    } finally {
      setGuardando(false)
    }
  }

  const cambios = nombres.trim() !== (perfil?.nombres ?? '') || apellidos.trim() !== (perfil?.apellidos ?? '')

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Mi perfil</h1>

      <form onSubmit={(e) => void guardar(e)} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5" noValidate>
        <Campo label="Correo" value={perfil?.correo || user?.email || ''} disabled readOnly />
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo label="Nombres" value={nombres} onChange={(e) => setNombres(e.target.value)} maxLength={120} />
          <Campo label="Apellidos" value={apellidos} onChange={(e) => setApellidos(e.target.value)} maxLength={120} />
        </div>
        {!online && <Aviso tono="aviso">Necesitas internet para guardar cambios en tu perfil.</Aviso>}
        {mensaje && <Aviso tono={mensaje.tono}>{mensaje.texto}</Aviso>}
        <Boton type="submit" cargando={guardando} disabled={!online || !cambios}>
          Guardar cambios
        </Boton>
      </form>
    </div>
  )
}
