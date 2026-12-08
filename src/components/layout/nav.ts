import type { ComponentType, SVGProps } from 'react'
import { CheckListIcon, GradeIcon, HomeIcon, ReportIcon, SettingsIcon, UsersIcon } from './icons'

export interface NavItem {
  to: string
  label: string
  /** Etiqueta corta para la barra inferior del celular. */
  short: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  /** Se muestra en la barra inferior del celular (máximo cinco). */
  mobile: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Inicio', short: 'Inicio', icon: HomeIcon, mobile: true },
  { to: '/cursos', label: 'Cursos y estudiantes', short: 'Cursos', icon: UsersIcon, mobile: true },
  { to: '/asistencia', label: 'Asistencia', short: 'Asistencia', icon: CheckListIcon, mobile: true },
  { to: '/calificaciones', label: 'Calificaciones', short: 'Notas', icon: GradeIcon, mobile: true },
  { to: '/reportes', label: 'Reportes', short: 'Reportes', icon: ReportIcon, mobile: false },
  { to: '/ajustes', label: 'Ajustes', short: 'Más', icon: SettingsIcon, mobile: true },
]
