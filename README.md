# Birthday Wishlist

Lista de regalos con reservas, metas de ahorro y panel privado. React, TypeScript, Tailwind, Supabase y Vercel.

## Ver el diseño sin base de datos

```bash
npm install
npm run preview:design
```

Los cambios viven en memoria y se pierden al recargar.

## Conectar Supabase

1. Ejecuta los archivos de `supabase/migrations/` en orden.
2. Ejecuta `supabase/seed/first_content.sql` una sola vez.
3. En el panel de Supabase, desactiva el registro de usuarios nuevos y el acceso público de Realtime.
4. Crea tu usuario en Authentication y agrégalo a la lista de administradores:
   `insert into private.admins select id from auth.users where email = 'tu-correo';`
5. Para otro proyecto, cambia las variables en `.env.production` y `.env.development`. Ejecuta `npm run dev`.

Ninguna variable es secreta. La clave secreta de Supabase no se usa en este proyecto.

## Publicar en Vercel

Importa el repositorio y publica. La dirección y la clave publicable ya van en `.env.production`; no son secretas. Después registra la dirección final en Supabase Auth.

## Pruebas

- `tests/security/database.test.mjs`: permisos, límites y reservas simultáneas. En un PostgreSQL vacío, ejecuta
  `tests/security/local-supabase-stub.sql`, las migraciones y luego `DATABASE_URL=... npm run test:database`.
- `tests/browser/journeys.py`: recorridos con la app real. Usa PostgREST y `tests/browser/local-supabase.mjs`.

El tiempo real y la subida de fotos solo se pueden probar contra un proyecto real de Supabase.
