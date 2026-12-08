import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '@/auth/context'
import { supabase } from '@/lib/supabase'
import { MIN_CLAVE, mensajeDeError, validarClave } from '@/auth/errores'
import { Aviso, Boton, Campo } from '@/components/ui'
import { PantallaCarga } from '@/components/PantallaCarga'

/**
 * Llega aquí desde el enlace del correo de recuperación.
 * Ese enlace abre una sesión temporal con la que se fija la nueva contraseña.
 */
export function RestablecerPage() {
  const { estado } = useAuth()
  const navigate = useNavigate()
  const [clave, setClave] = useState('')
  const [confirmar, setConfirmar] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [cargando, setCargando] = useState(false)

  if (estado === 'cargando') return <PantallaCarga />

  const enviar = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    const errClave = validarClave(clave)
    if (errClave) return setError(errClave)
    if (clave !== confirmar) return setError('Las contraseñas no coinciden.')

    setCargando(true)
    const { error } = await supabase!.auth.updateUser({ password: clave })
    setCargando(false)
    if (error) return setError(mensajeDeError(error))
    // Recargar limpia el estado de recuperación y entra al cuaderno.
    navigate('/', { replace: true })
    window.location.reload()
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-gradient-to-b from-brand-50 to-slate-50 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {estado === 'sin-sesion' ? (
          <div className="space-y-4 text-center">
            <h1 className="text-lg font-semibold text-slate-900">Enlace no válido</h1>
            <p className="text-sm text-slate-600">El enlace venció o ya se usó. Pide uno nuevo.</p>
            <Link to="/recuperar" className="inline-block text-sm font-medium text-brand-700 hover:underline">
              Pedir otro enlace
            </Link>
          </div>
        ) : (
          <form onSubmit={(e) => void enviar(e)} className="space-y-4" noValidate>
            <h1 className="text-lg font-semibold text-slate-900">Nueva contraseña</h1>
            <Campo
              label="Nueva contraseña"
              type="password"
              autoComplete="new-password"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              ayuda={`Al menos ${MIN_CLAVE} caracteres, con letras y números.`}
            />
            <Campo
              label="Confirmar contraseña"
              type="password"
              autoComplete="new-password"
              value={confirmar}
              onChange={(e) => setConfirmar(e.target.value)}
            />
            {error && <Aviso tono="error">{error}</Aviso>}
            <Boton type="submit" cargando={cargando} className="w-full">
              Guardar contraseña
            </Boton>
          </form>
        )}
      </div>
    </div>
  )
}
