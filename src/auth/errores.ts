/** Traduce los errores de Supabase Auth a mensajes claros para el docente. */
export function mensajeDeError(error: unknown): string {
  if (!navigator.onLine) return 'No hay conexión a internet. Conéctate e inténtalo de nuevo.'

  const e = error as { code?: string; message?: string; status?: number } | null
  const code = e?.code ?? ''
  const msg = e?.message ?? ''

  const porCodigo: Record<string, string> = {
    invalid_credentials: 'Correo o contraseña incorrectos.',
    email_not_confirmed: 'Aún no confirmas tu correo. Revisa tu bandeja de entrada (y la carpeta de spam).',
    user_already_exists: 'Ya existe una cuenta con ese correo. Intenta ingresar o recuperar tu contraseña.',
    email_exists: 'Ya existe una cuenta con ese correo. Intenta ingresar o recuperar tu contraseña.',
    weak_password: 'La contraseña es muy débil. Usa al menos 8 caracteres con letras y números.',
    same_password: 'La nueva contraseña debe ser distinta de la anterior.',
    over_email_send_rate_limit: 'Se enviaron demasiados correos. Espera unos minutos e inténtalo de nuevo.',
    over_request_rate_limit: 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.',
    signup_disabled: 'El registro está deshabilitado por ahora.',
    email_address_invalid: 'El correo no es válido.',
    otp_expired: 'El enlace venció o ya se usó. Pide uno nuevo.',
    captcha_failed: 'No se pudo verificar que eres una persona. Inténtalo de nuevo.',
  }
  if (porCodigo[code]) return porCodigo[code]

  if (/failed to fetch|network/i.test(msg)) return 'No se pudo conectar con el servidor. Revisa tu conexión.'
  if (e?.status === 429) return porCodigo.over_request_rate_limit!

  return 'Ocurrió un error inesperado. Inténtalo de nuevo.'
}

export const MIN_CLAVE = 8

export function validarClave(clave: string): string | null {
  if (clave.length < MIN_CLAVE) return `La contraseña debe tener al menos ${MIN_CLAVE} caracteres.`
  if (!/[a-zA-Z]/.test(clave) || !/\d/.test(clave)) return 'La contraseña debe tener letras y números.'
  return null
}

export function validarCorreo(correo: string): string | null {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim()) ? null : 'Escribe un correo válido.'
}
