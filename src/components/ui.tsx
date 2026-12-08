import { useId, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react'

/** Campo de formulario con etiqueta, ayuda y error. */
export function Campo({
  label,
  error,
  ayuda,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string | null; ayuda?: string }) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || ayuda ? `${id}-info` : undefined}
        className={`block w-full rounded-lg border bg-white px-3 py-2.5 text-base text-slate-900 shadow-sm outline-none transition focus:ring-2 sm:text-sm ${
          error ? 'border-red-400 focus:ring-red-200' : 'border-slate-300 focus:border-brand-500 focus:ring-brand-100'
        }`}
        {...props}
      />
      {(error || ayuda) && (
        <p id={`${id}-info`} className={`mt-1 text-xs ${error ? 'text-red-600' : 'text-slate-500'}`}>
          {error ?? ayuda}
        </p>
      )}
    </div>
  )
}

type Variante = 'primario' | 'secundario' | 'peligro'

const estilos: Record<Variante, string> = {
  primario: 'bg-brand-700 text-white hover:bg-brand-800 disabled:bg-brand-700/60',
  secundario: 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-60',
  peligro: 'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-600/60',
}

export function Boton({
  variante = 'primario',
  cargando = false,
  className = '',
  children,
  disabled,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variante?: Variante; cargando?: boolean }) {
  return (
    <button
      disabled={disabled || cargando}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed ${estilos[variante]} ${className}`}
      {...props}
    >
      {cargando && <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
      {children}
    </button>
  )
}

type Tono = 'info' | 'exito' | 'aviso' | 'error'

const tonos: Record<Tono, string> = {
  info: 'border-sky-200 bg-sky-50 text-sky-900',
  exito: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  aviso: 'border-amber-200 bg-amber-50 text-amber-900',
  error: 'border-red-200 bg-red-50 text-red-800',
}

export function Aviso({ tono = 'info', children }: { tono?: Tono; children: ReactNode }) {
  return (
    <div role={tono === 'error' ? 'alert' : 'status'} className={`rounded-lg border p-3 text-sm ${tonos[tono]}`}>
      {children}
    </div>
  )
}
