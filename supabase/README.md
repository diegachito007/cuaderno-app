# Supabase

## Estructura

```
supabase/
  migrations/       esquema del servidor, en orden (una migración por cambio)
  tests/database/   pruebas pgTAP de las reglas de seguridad
```

Principios (modelo, sección 13):

- Las columnas de privilegio (rol, licencia, espacio) solo cambian por funciones del servidor o por el super_admin.
- Nunca se autoriza con `user_metadata`.
- El super_admin se define en la tabla `administradores_plataforma`, sin políticas: nadie la lee ni la escribe desde la app.
- Cada tabla nace con RLS activada y con pruebas que comprueban qué puede ver y escribir cada tipo de usuario.

## Configuración del proyecto en la nube (H1)

### 1. Crear el proyecto

En supabase.com crea un proyecto (por ejemplo `cuaderno-dev`) en la región más cercana a Ecuador. Guarda la contraseña de la base.

### 2. Aplicar la migración

Opción simple: en el panel, **SQL Editor → New query**, pega el contenido de `migrations/20261208120000_cuentas.sql` y ejecútalo una sola vez.

Opción con la CLI (recomendada a medida que crezcan las migraciones):

```bash
npx supabase login
npx supabase init                       # solo la primera vez (crea config.toml)
npx supabase link --project-ref <ref>   # el ref está en la URL del panel
npx supabase db push
```

### 3. Configurar Auth

En **Authentication**:

- **Sign In / Providers → Email:** activado, con **Confirm email** activado.
- **Política de contraseñas:** longitud mínima 8 (la app también lo exige).
- **URL Configuration:**
  - *Site URL:* la dirección de Vercel (por ejemplo `https://cuaderno-app.vercel.app`).
  - *Redirect URLs:* agrega `https://cuaderno-app.vercel.app/**` y `http://localhost:5173/**`.
- **Emails → Templates:** traduce al español los correos de confirmación y de recuperación de contraseña.

> El correo integrado de Supabase sirve para pruebas pero tiene un límite muy bajo de envíos por hora. El SMTP propio se configura en el hito H10.

### 4. Google (opcional, se puede dejar para después)

1. En Google Cloud Console crea un *OAuth client ID* de tipo *Web application*.
2. En *Authorized redirect URIs* pon `https://<ref>.supabase.co/auth/v1/callback`.
3. En Supabase, **Authentication → Providers → Google**, pega el Client ID y el Client Secret y actívalo.
4. En la app, define `VITE_AUTH_GOOGLE=true`. Sin esa variable el botón de Google no aparece.

### 5. Variables de entorno

En `.env.local` (tu PC) y en **Vercel → Settings → Environment Variables**:

```
VITE_SUPABASE_URL=https://<ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<clave anon o publishable de Project Settings → API>
VITE_AUTH_GOOGLE=false
```

Después de cambiar variables en Vercel, vuelve a desplegar.

### 6. Nombrarte super_admin

Regístrate en la app con tu correo, confírmalo y luego, en el **SQL Editor**:

```sql
insert into public.administradores_plataforma (user_id)
select id from auth.users where email = 'tu-correo@ejemplo.com';
```

## Pruebas de seguridad

Requieren Docker Desktop y la CLI:

```bash
npx supabase start
npx supabase test db
```

`tests/database/01_cuentas.test.sql` comprueba, entre otras cosas, que un docente solo ve su perfil, no puede volverse super_admin, no puede cambiar su correo ni borrar su perfil, y que la metadata del usuario no da privilegios.
