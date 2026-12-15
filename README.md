# Beer OS v0.2 — starter funcional

Este paquete contiene una base inicial de Next.js + Supabase:
- Inicio de sesión por correo y contraseña.
- Dashboard privado con navegación visual.
- Esquema SQL inicial para movimientos financieros, préstamos, socios, productos, mesas, pedidos, cobros e inventario.
- Políticas RLS para que cada usuario solo acceda a sus propios registros.

## Requisitos
- Node.js 20 o superior.
- Proyecto Supabase.
- Cuenta Vercel.

## Configuración local
1. Descomprimir el ZIP.
2. Ejecutar `npm install`.
3. Copiar `.env.example` a `.env.local`.
4. Completar `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` desde Supabase > Project Settings > API.
5. En Supabase > SQL Editor, ejecutar `supabase/schema.sql`.
6. En Supabase Authentication, crear el usuario administrador con el correo y contraseña elegidos. Desactivar el registro público (Signups) después de crear la cuenta.
7. Ejecutar `npm run dev` y abrir http://localhost:3000.

## Publicar en Vercel
1. Subir este proyecto a un repositorio Git privado.
2. Importar el repositorio en Vercel.
3. Agregar las mismas dos variables de entorno en Project Settings > Environment Variables.
4. Deploy.

## Seguridad
- Nunca usar `service_role` en el navegador ni compartirla.
- No subir `.env.local` al repositorio.
- Este starter aún no implementa formularios CRUD ni transacciones completas de venta; el dashboard indica expresamente que no hay datos reales cargados. El esquema es una primera base y debe ampliarse con validaciones, funciones transaccionales, auditoría y pruebas antes de operar el bar.
