# Beer OS — versión de prueba integral (demo local)

Sistema de prueba para Beer para Vivir. Incluye panel, punto de venta, tickets imprimibles, inventario por unidades, control individual de barriles, movimientos financieros e informes básicos.

## IMPORTANTE: alcance de esta entrega
Esta versión funciona en el navegador y guarda los datos en `localStorage` del equipo/navegador donde se usa. Incluye datos ficticios precargados para recorrer los circuitos sin cargar información real. **Todavía no sincroniza con Supabase, no tiene usuarios multi-dispositivo, no emite factura fiscal ni reemplaza ARCA.** No mezclar la demo con registros reales. El botón “Reiniciar demo” borra los datos locales de esta aplicación y restaura los ejemplos.

## Cómo probar
1. Descomprimir el ZIP.
2. En la carpeta, ejecutar `npm install`.
3. Ejecutar `npm run dev` y abrir `http://localhost:3000`.
4. Probar el POS: agregar productos, cobrar y abrir el ticket. En la vista de ticket se puede elegir 58 mm, 80 mm o A4 e imprimir con el diálogo del navegador.
5. En Inventario, agregar latas/botellas por unidad. En Barriles, registrar un barril, conectarlo a una de las cuatro canillas y vender pintas desde el POS. Cada pinta descuenta 473 ml (0,473 L). Registrar mermas o ajustes desde la ficha del barril.
6. En Finanzas, registrar ingresos y egresos manuales. Las ventas del POS se muestran separadas para evitar duplicarlas como ingreso manual.
7. En Informes, revisar totales y exportar un respaldo JSON.

## Publicar en el Vercel que ya tenés
Subir el contenido de esta carpeta al repositorio `beer-os` (reemplazando los archivos anteriores), hacer commit/push y esperar el redeploy de Vercel. No crear otro proyecto. Esta versión no requiere variables Supabase porque es una demo local.

## Próxima etapa para producción
Antes de usar con dinero o stock real hay que integrar y probar Supabase (persistencia multi-dispositivo), autenticación/RLS, auditoría, cierre y arqueo de caja, comandas y mesas completas, división de cuentas, conciliación, compras/proveedores, permisos y copias de seguridad. La impresión es por diálogo del navegador; la impresión silenciosa requiere integración con impresora/hardware. El ticket indica que no es comprobante fiscal.

## Tecnologías
Next.js 14, React 18, TypeScript, Lucide React. Identidad visual: verde profundo, lima y acento amarillo; marca Beer para Vivir.
