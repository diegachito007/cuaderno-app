import { Link } from 'react-router'

export function AjustesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-slate-900">Ajustes</h1>
      <ul className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
        <Item to="/reportes" title="Reportes" desc="Cierre de periodo, PDF y hoja de transcripción." />
        <Item to="/ajustes/diagnostico" title="Diagnóstico del equipo" desc="Conexión, almacenamiento y base local." />
      </ul>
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
