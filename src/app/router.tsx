import { createBrowserRouter } from 'react-router'
import { AppShell } from '@/components/layout/AppShell'
import { InicioPage } from '@/pages/InicioPage'
import { PlaceholderPage } from '@/pages/PlaceholderPage'
import { AjustesPage } from '@/pages/AjustesPage'
import { DiagnosticoPage } from '@/pages/DiagnosticoPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <InicioPage /> },
      {
        path: 'cursos',
        element: <PlaceholderPage title="Cursos y estudiantes" hito="H3 y H5" />,
      },
      {
        path: 'asistencia',
        element: <PlaceholderPage title="Asistencia" hito="H6" />,
      },
      {
        path: 'calificaciones',
        element: <PlaceholderPage title="Calificaciones" hito="H7" />,
      },
      {
        path: 'reportes',
        element: <PlaceholderPage title="Reportes y cierre de periodo" hito="H8" />,
      },
      { path: 'ajustes', element: <AjustesPage /> },
      { path: 'ajustes/diagnostico', element: <DiagnosticoPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
