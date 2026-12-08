import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { supabase } from '@/lib/supabase'
import { MIN_CLAVE, mensajeDeError, validarClave, validarCorreo } from '@/auth/errores'
import { Aviso, Boton, Campo } from '@/components/ui'
import { BotonGoogle } from './BotonGoogle'

type Errores = Partial<Record<'nombres' | 'apellidos' | 'correo' | 'clave' | 'confirmar' | 'general', string>>

export function RegistroPage() {
  const [nombres, setNombres] = useState('')
  const [apellidos, setApellidos] = useState('')
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [confirmar, setConfirmar] = useState('')
  const [errores, setErrores] = useState<Errores>({})
  const [cargando, setCargando] = useState(false)
  const [enviadoA, setEnviadoA] = useState<string | null>(null)

  const enviar = async (e: FormEvent) => {
    e.preventDefault()
    const nuevos: Errores = {}
    if (!nombres.trim()) nuevos.nombres = 'Escribe tus nombres.'
    if (!apellidos.trim()) nuevos.apellidos = 'Escribe tus apellidos.'
    nuevos.correo = validarCorreo(correo) ?? undefined
    nuevos.clave = validarClave(clave) ?? undefined
    if (clave !== confirmar) nuevos.confirmar = 'Las contraseñas no coinciden.'
    const hayErrores = Object.values(nuevos).some(Boolean)
    setErrores(nuevos)
    if (hayErrores) return

    setCargando(true)
    const { error } = await supabase!.auth.signUp({
      email: correo.trim(),
      password: clave,
      options: {
        emailRedirectTo: window.location.origin,
        data: { nombres: nombres.trim(), apellidos: apellidos.trim() },
      },
    })
    setCargando(false)
    if (error) return setErrores({ general: mensajeDeError(error) })
    // Por privacidad, Supabase responde igual si el correo ya tenía cuenta:
    // el mensaje tampoco lo revela.
    setEnviadoA(correo.trim())
  }

  if (enviadoA) {
    return (
      <div className="space-y-4 text-center">
        <h1 className="text-lg font-semibold text-slate-900">Revisa tu correo</h1>
        <p className="text-sm text-slate-600">
          Si <strong>{enviadoA}</strong> no tenía cuenta, te enviamos un enlace para confirmarla. Ábrelo
          para activar tu cuaderno. Revisa también la carpeta de spam.
        </p>
        <p className="text-xs text-slate-500">
          Puedes abrir el enlace en cualquier equipo. Después ingresa aquí con tu correo y contraseña.
        </p>
        <Link to="/ingresar" className="inline-block text-sm font-medium text-brand-700 hover:underline">
          Ir a ingresar
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">Crear cuenta</h1>
        <p className="mt-1 text-sm text-slate-500">Prueba el cuaderno 30 días sin costo.</p>
      </div>
      <BotonGoogle />
      <form onSubmit={(e) => void enviar(e)} className="space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo
            label="Nombres"
            autoComplete="given-name"
            value={nombres}
            onChange={(e) => setNombres(e.target.value)}
            error={errores.nombres}
            maxLength={120}
          />
          <Campo
            label="Apellidos"
            autoComplete="family-name"
            value={apellidos}
            onChange={(e) => setApellidos(e.target.value)}
            error={errores.apellidos}
            maxLength={120}
          />
        </div>
        <Campo
          label="Correo"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          error={errores.correo}
        />
        <Campo
          label="Contraseña"
          type="password"
          autoComplete="new-password"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          error={errores.clave}
          ayuda={`Al menos ${MIN_CLAVE} caracteres, con letras y números.`}
        />
        <Campo
          label="Confirmar contraseña"
          type="password"
          autoComplete="new-password"
          value={confirmar}
          onChange={(e) => setConfirmar(e.target.value)}
          error={errores.confirmar}
        />
        {errores.general && <Aviso tono="error">{errores.general}</Aviso>}
        <Boton type="submit" cargando={cargando} className="w-full">
          Crear cuenta
        </Boton>
      </form>
      <p className="text-center text-sm text-slate-600">
        ¿Ya tienes cuenta?{' '}
        <Link to="/ingresar" className="font-medium text-brand-700 hover:underline">
          Ingresa
        </Link>
      </p>
    </div>
  )
}
