# Impulso AI

MVP para restaurantes. Un pago CoDi de demo de $0.01 MXN activa la generación de un anuncio cuadrado y textos para Instagram y Facebook.

## Configuración

1. Ejecuta `npm ci`. Copia `.env.example` a `.env.local` y completa las variables de servidor.
2. Aplica `supabase/migrations/202612090001_campaigns.sql` en tu proyecto de Supabase. La migración crea las tablas y el bucket privado.
3. En Pey, verifica que la API key esté vinculada a la cuenta CoDi activa que debe recibir los pagos. Deja `PEY_BANK_ACCOUNT_ID` vacío para usar esa cuenta. Si eliges explícitamente una cuenta registrada por API, configura su identificador en esa variable. Registra `https://<tu-dominio>/api/webhooks/pey` como destino y copia su secreto en `PEY_WEBHOOK_SECRET`.
4. En Inngest, configura sus claves y sincroniza `https://<tu-dominio>/api/inngest`. Para ejecutar Inngest localmente usa `INNGEST_DEV=1` en el entorno de la aplicación y apunta el servidor de desarrollo de Inngest a la ruta local.
5. Ejecuta `npm run dev` para abrir la app localmente. Para recibir webhooks reales usa un despliegue HTTPS o un túnel hacia el entorno local.

## Prueba de la demo

1. Carga el ejemplo de Burger House, genera el QR y escanéalo con CoDi desde otro dispositivo. La cuenta de pruebas de Pey recibe el centavo y el proveedor indica que ese dinero no se devuelve.
2. Autoriza el pago y confirma que el estado cambia a producción en la misma página. Descarga la imagen y los textos.
3. Reenvía la misma notificación desde Pey y comprueba que se conserva una sola producción. Los pagos adicionales o con importe incorrecto se registran en la tabla `payments`.
4. Prueba un fallo de generación. Tras agotar sus reintentos automáticos, la página ofrece un reintento sin nuevo cobro.

La sesión del último encargo se recupera en el mismo navegador. La UI consulta periódicamente el estado mediante la API autenticada. Si falla el primer envío a Inngest, una tarea programada vuelve a despachar las órdenes pendientes.

## Referencias

- [Cuenta de pruebas de Pey](https://docs.pey.mx/docs/tutorials/getting-started/create-an-api-key/)
- [Foto del ejemplo](https://unsplash.com/es/fotos/una-hamburguesa-con-lechuga-tomate-y-queso-OMNyKhdExJU)
