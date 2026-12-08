# Supabase

El servidor se prepara en el hito H1. Pasos previstos:

```bash
npx supabase init        # crea supabase/config.toml
npx supabase start       # levanta Postgres, Auth y Storage locales con Docker
npx supabase migration new perfiles
npx supabase test db     # pruebas pgTAP de las reglas de seguridad
```

Principios (del modelo, sección 13):

- Las columnas de privilegio (rol, licencia, espacio) solo cambian por funciones del servidor o por el super_admin.
- Nunca se autoriza con `user_metadata`.
- El super_admin se define en una tabla, no en el token.
- Cada tabla nace con RLS activada y con pruebas que comprueban qué puede ver y escribir cada tipo de usuario.
