import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { supabase } from '@/lib/supabase'
import { mensajeDeError, validarCorreo } from '@/auth/errores'
import { Aviso, Boton, Campo } from '@/components/ui'

export function RecuperarPage() {
  const [correo, setCorreo] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [cargando, setCargando] = useState(false)
  const [enviado, setEnviado] = useState(false)

  const enviar = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    const errCorreo = validarCorreo(correo)
    if (errCorreo) return setError(errCorreo)

    setCargando(true)
    const { error } = await supabase!.auth.resetPasswordForEmail(correo.trim(), {
      redirectTo: `${window.location.origin}/restablecer`,
    })
    setCargando(false)
    if (error) return setError(mensajeDeError(error))
    setEnviado(true)
  }

  if (enviado) {
    return (
      <div className="space-y-4 text-center">
        <h1 className="text-lg font-semibold text-slate-900">Revisa tu correo</h1>
        <p className="text-sm text-slate-600">
          Si existe una cuenta con ese correo, te enviamos un enlace para elegir una nueva contraseña.
        </p>
        <Link to="/ingresar" className="inline-block text-sm font-medium text-brand-700 hover:underline">
          Volver a ingresar
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">Recuperar contraseña</h1>
        <p className="mt-1 text-sm text-slate-500">Te enviaremos un enlace a tu correo.</p>
      </div>
      <form onSubmit={(e) => void enviar(e)} className="space-y-4" noValidate>
        <Campo
          label="Correo"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />
        {error && <Aviso tono="error">{error}</Aviso>}
        <Boton type="submit" cargando={cargando} className="w-full">
          Enviar enlace
        </Boton>
      </form>
      <p className="text-center text-sm">
        <Link to="/ingresar" className="text-brand-700 hover:underline">
          Volver a ingresar
        </Link>
      </p>
    </div>
  )
}
