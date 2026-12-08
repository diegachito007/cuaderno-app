import { useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { supabase } from '@/lib/supabase'
import { mensajeDeError, validarCorreo } from '@/auth/errores'
import { Aviso, Boton, Campo } from '@/components/ui'
import { BotonGoogle } from './BotonGoogle'

export function IngresarPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const desde = (location.state as { desde?: string } | null)?.desde ?? '/'

  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [cargando, setCargando] = useState(false)

  const enviar = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    const errCorreo = validarCorreo(correo)
    if (errCorreo) return setError(errCorreo)
    if (!clave) return setError('Escribe tu contraseña.')

    setCargando(true)
    const { error } = await supabase!.auth.signInWithPassword({ email: correo.trim(), password: clave })
    setCargando(false)
    if (error) return setError(mensajeDeError(error))
    navigate(desde, { replace: true })
  }

  return (
    <div className="space-y-5">
      <h1 className="text-lg font-semibold text-slate-900">Ingresar</h1>
      <BotonGoogle />
      <form onSubmit={(e) => void enviar(e)} className="space-y-4" noValidate>
        <Campo
          label="Correo"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />
        <Campo
          label="Contraseña"
          type="password"
          autoComplete="current-password"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
        />
        {error && <Aviso tono="error">{error}</Aviso>}
        <Boton type="submit" cargando={cargando} className="w-full">
          Ingresar
        </Boton>
      </form>
      <div className="flex flex-col items-center gap-2 text-sm">
        <Link to="/recuperar" className="text-brand-700 hover:underline">
          Olvidé mi contraseña
        </Link>
        <p className="text-slate-600">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="font-medium text-brand-700 hover:underline">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  )
}
