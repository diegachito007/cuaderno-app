export function PlaceholderPage({ title, hito }: { title: string; hito: string }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-slate-900">{title}</h1>
      <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
        Este módulo se construye en el hito {hito}.
      </div>
    </div>
  )
}
