# Configuración del Proyecto Supabase + Next.js

## 1. Configuración de Variables de Entorno

Has solicitado saber dónde ubicar la **URL** y la **Anon Key**.

1.  Ve a tu **Supabase Dashboard** (https://supabase.com/dashboard).
2.  Selecciona tu proyecto.
3.  Dirígete a **Project Settings** (icono de engranaje ⚙️ abajo a la izquierda).
4.  Haz clic en **API**.
5.  Allí encontrarás:
    *   **Project URL**: Esta es tu `NEXT_PUBLIC_SUPABASE_URL`.
    *   **Project API keys** (anon public): Esta es tu `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

Copia estos valores y pégalos en el archivo `.env.local` en la raíz de este proyecto:

```bash
NEXT_PUBLIC_SUPABASE_URL=tu_url_aqui
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

## 2. Configuración de la Base de Datos

Para que la aplicación funcione (CRUD de Todos), necesitas crear la tabla en tu base de datos Supabase.

1.  Ve al **SQL Editor** en tu Supabase Dashboard.
2.  Copia y pega el contenido del archivo `supabase/schema.sql` (ubicado en este proyecto).
3.  Ejecuta la consulta ("Run").

Esto creará la tabla `todos` y configurará las políticas de seguridad (RLS) para que cada usuario solo vea sus propios datos.

## 3. Ejecutar el Proyecto

```bash
npm install
npm run dev
```

Abre http://localhost:3000 en tu navegador.
