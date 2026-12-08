import { createBrowserRouter } from 'react-router'
import { RequireAuth } from '@/auth/RequireAuth'
import { AppShell } from '@/components/layout/AppShell'
import { AuthLayout } from '@/pages/auth/AuthLayout'
import { IngresarPage } from '@/pages/auth/IngresarPage'
import { RegistroPage } from '@/pages/auth/RegistroPage'
import { RecuperarPage } from '@/pages/auth/RecuperarPage'
import { RestablecerPage } from '@/pages/auth/RestablecerPage'
import { InicioPage } from '@/pages/InicioPage'
import { PlaceholderPage } from '@/pages/PlaceholderPage'
import { AjustesPage } from '@/pages/AjustesPage'
import { PerfilPage } from '@/pages/PerfilPage'
import { DiagnosticoPage } from '@/pages/DiagnosticoPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

export const router = createBrowserRouter([
  // Pantallas públicas (exigen internet)
  {
    element: <AuthLayout />,
    children: [
      { path: 'ingresar', element: <IngresarPage /> },
      { path: 'registro', element: <RegistroPage /> },
      { path: 'recuperar', element: <RecuperarPage /> },
    ],
  },
  { path: 'restablecer', element: <RestablecerPage /> },

  // Cuaderno (funciona sin internet una vez iniciada la sesión)
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/',
        element: <AppShell />,
        children: [
          { index: true, element: <InicioPage /> },
          { path: 'cursos', element: <PlaceholderPage title="Cursos y estudiantes" hito="H3 y H5" /> },
          { path: 'asistencia', element: <PlaceholderPage title="Asistencia" hito="H6" /> },
          { path: 'calificaciones', element: <PlaceholderPage title="Calificaciones" hito="H7" /> },
          { path: 'reportes', element: <PlaceholderPage title="Reportes y cierre de periodo" hito="H8" /> },
          { path: 'ajustes', element: <AjustesPage /> },
          { path: 'ajustes/perfil', element: <PerfilPage /> },
          { path: 'ajustes/diagnostico', element: <DiagnosticoPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
