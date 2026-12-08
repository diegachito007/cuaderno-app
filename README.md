# Cuaderno Docente

Cuaderno digital para el docente ecuatoriano que funciona sin internet. Los datos viven en el dispositivo (celular, tablet o PC) y la nube solo guarda cuentas, licencias, catálogo y respaldos cifrados.

- **Cliente:** React + TypeScript + Vite + Tailwind CSS v4, como aplicación web instalable (PWA).
- **Base local:** IndexedDB con Dexie.
- **Servidor mínimo:** Supabase (Auth, Postgres con RLS, Storage y Edge Functions).

El alcance y el orden de construcción están en los documentos del proyecto: *Modelo del SaaS* (v2.2) y *Plan de desarrollo* (hitos H0 a H10 de la fase 1a).

## Requisitos

- Node.js 20 o superior.
- Para el servidor local (desde el hito H1): Docker Desktop y la CLI de Supabase (`npx supabase`).

## Arranque

```bash
npm install
cp .env.example .env.local   # opcional en H0: sin Supabase la app abre en modo solo local
npm run dev
```

La consola muestra una dirección local y otra de red (`http://192.168.x.x:5173`). Con la de red se abre desde el celular en la misma wifi.

Otros comandos:

| Comando | Qué hace |
| --- | --- |
| `npm run build` | Revisa tipos y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve la versión de producción (la mejor forma de probar el modo sin conexión) |
| `npm run typecheck` | Solo revisa tipos |
| `npm test` | Pruebas unitarias con Vitest |

## Cómo probar el hito H0

1. `npm run build` y luego `npm run preview`.
2. Abre la dirección de red en el celular y usa **Agregar a pantalla de inicio**.
3. Entra a **Ajustes → Diagnóstico del equipo** y anota el identificador del equipo y el número de aperturas.
4. Activa el modo avión, cierra la app por completo y ábrela de nuevo desde el ícono.
5. Debe abrir igual, mostrar **Sin conexión**, conservar el mismo identificador y sumar una apertura.
6. Revisa que **Almacenamiento persistente** diga *Concedido* (con la app instalada).

> En iPhone el service worker solo funciona con HTTPS o en `localhost`. Para probar desde el iPhone por la red local hace falta un túnel HTTPS o publicar una vista previa (por ejemplo en Vercel o Netlify).

## Cómo probar el hito H1 (cuentas)

Antes, configura Supabase siguiendo `supabase/README.md`.

1. **Registro:** crea una cuenta con nombres, apellidos, correo y contraseña. Llega un correo de confirmación.
2. **Confirmación:** abre el enlace (puede ser en otro equipo) e ingresa con tu correo y contraseña.
3. **Perfil:** en **Más → Mi perfil** cambia tus nombres y guarda. En el panel de Supabase, la tabla `perfiles` debe reflejar el cambio.
4. **Sin conexión:** con la sesión iniciada, activa el modo avión, cierra la app y ábrela de nuevo. Debe entrar directo a tu cuaderno.
5. **Recuperar contraseña:** cierra sesión, usa **Olvidé mi contraseña** y sigue el enlace del correo.
6. **Dos cuentas en un equipo:** ingresa con otra cuenta y revisa en **Diagnóstico** que el cuaderno abierto cambia (`cuaderno-u-<id>`).
7. **Seguridad:** `npx supabase test db` (ver `supabase/README.md`).

## Estructura

```
src/
  app/            rutas
  auth/           sesión offline-first, perfil y mensajes de error
  components/     interfaz compartida (estructura, navegación, formularios, avisos)
  db/             base local: esquema Dexie, metadatos y repositorio de escritura
  hooks/          hooks de React
  lib/            utilidades (identificadores, Supabase, almacenamiento)
  pages/          pantallas
supabase/
  migrations/     esquema del servidor (desde H1)
```

## Reglas de la base local

- Hay dos bases en cada equipo: `cuaderno` (del equipo: identificador y aperturas) y `cuaderno-u-<id de usuario>` (el cuaderno de cada cuenta). Si dos docentes comparten equipo, sus datos no se mezclan.
- Cerrar sesión no borra el cuaderno del equipo. Vuelve a aparecer al ingresar con la misma cuenta.

- Todo registro del cuaderno lleva `id` (UUID v7), `updatedAt`, `updatedBy` (equipo) y `deletedAt` (borrado lógico).
- Se escribe solo con `saveRecord` y `softDelete` de `src/db/repository.ts`, que anotan el cambio en la bitácora `changes`. De ahí salen el archivo de respaldo (H9) y la sincronización (fase 1b).
- Cada hito que agrega tablas sube la versión del esquema en `src/db/database.ts`. Una versión publicada no se modifica.
- Ante un choque al fusionar gana la edición más reciente y desempata el identificador del equipo.
