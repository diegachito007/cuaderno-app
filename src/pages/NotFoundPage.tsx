import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-xl font-semibold text-slate-900">Página no encontrada</h1>
      <Link to="/" className="mt-4 inline-block text-brand-700 underline">
        Volver al inicio
      </Link>
    </div>
  )
}
