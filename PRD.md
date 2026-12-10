# Impulso AI — Documento de requerimientos y plan de desarrollo

**Proyecto:** HAMCSoft | **Hackatón México 2026:** caso 15, Fábrica de encargos con IA  
**Fecha:** 9 de diciembre de 2026 | **Versión:** 0.1 — propuesta MVP

## 1. Selección del sector

| Sector | Producto generado | Dificultad |
|---|---|---|
| Marketing | Paquetes publicitarios | Media |
| Restaurantes | Menús y campañas | Baja |
| Inmobiliario | Fichas comerciales | Baja |
| Turismo | Itinerarios y guías | Baja |
| Comercio electrónico | Fotografías y descripciones | Media |
| Diseño gráfico | Carteles e invitaciones | Media |
| Recursos humanos | CV y cartas | Baja |
| Eventos | Invitaciones y publicidad | Media |

Se propone marketing digital para pequeñas y medianas empresas, comenzando con restaurantes. La fábrica será reutilizable para otros sectores.

## 2. Concepto del producto

**Impulso AI — Tu próxima campaña comienza con un pago.**

Fábrica digital de contenido publicitario bajo demanda. El pago confirmado se convierte en una orden de producción automática mediante CoDi, Pey e inteligencia artificial.

### Problemática
Los pequeños negocios necesitan promocionarse, pero no siempre tienen diseñador, departamento de marketing o presupuesto para una agencia. El proceso tradicional requiere cotización, pago, instrucciones y espera.

### Solución
Seleccionar un servicio, proporcionar información del negocio, personalizar el encargo, pagar mediante CoDi, activar la producción automáticamente y descargar el resultado. Sin suscripción ni validación manual del pago.

## 3. Catálogo de servicios

| Servicio | Precio propuesto | Alcance |
|---|---:|---|
| Campaña para redes sociales | $49 MXN | MVP funcional |
| Menú digital PDF | $99 MXN | Futuro |
| Calendario de contenido de 30 días | $79 MXN | Futuro |
| Flyer promocional | $29 MXN | Futuro |

Precios ilustrativos; utilizar un importe reducido para la prueba real, sujeto a las condiciones de Pey.

### Entregables del MVP
- Una imagen publicitaria personalizada.
- Tres textos para publicaciones.
- Una descripción para Instagram y Facebook.
- Hashtags, llamado a la acción y recomendación de publicación.
- Archivo descargable con el contenido.

## 4. Recorrido del usuario

1. Seleccionar campaña publicitaria.
2. Personalizar nombre, promoción, colores y público objetivo.
3. Recibir y autorizar solicitud de pago CoDi.
4. El servidor verifica la confirmación de Pey.
5. Se activa una orden de producción: textos, imagen y composición.
6. El cliente visualiza el progreso y descarga la campaña.

## 5. Prototipo conceptual de la demo

Ejemplo: **Burger House**, promoción **2 hamburguesas por $149**, público jóvenes y familias, tono juvenil, color naranja.

| Pantalla | Comportamiento |
|---|---|
| Encargo | Formulario con nombre, oferta, público, tono (juvenil, elegante o familiar) y color de marca |
| Pago | Resumen de orden, importe y solicitud bancaria; estado esperando pago |
| Producción | Confirmación, creación del trabajo, preparación de instrucciones y generación |
| Entrega | Diseño cuadrado con nombre, promoción y CTA; textos, hashtags, copia y descarga |

Ejemplo de texto: «¡Llegó el momento de consentirte! En Burger House tenemos una promoción que no te puedes perder: 2 hamburguesas por $149. ¡Etiqueta a tus amigos y ven a disfrutar!»

El prototipo de conversación era simulado. La aplicación final debe realizar pagos y generación reales; este documento no contiene una implementación ejecutable.

## 6. Requerimientos

### 6.1 Objetivo general
Desarrollar una plataforma web de generación automatizada de productos digitales mediante IA, donde la confirmación de un pago CoDi a través de Pey desencadene la producción y entrega del encargo.

### 6.2 Objetivos específicos
Facilitar material publicitario, integrar solicitudes de pago, validar pagos en servidor, automatizar contenido, evitar duplicados, proporcionar seguimiento en tiempo real y permitir descargas.

### 6.3 Actores
| Actor | Responsabilidad |
|---|---|
| Cliente | Configurar, pagar y recibir encargos |
| Administrador | Supervisar órdenes, pagos y errores |
| Pey | Gestionar solicitudes y notificaciones |
| Servicio de IA | Generar productos digitales |
| Sistema de producción | Coordinar generación y entrega |

### 6.4 Requerimientos funcionales
P0: indispensable; P1: si hay tiempo; P2: futuro comercial.

| ID | Requerimiento | Prioridad |
|---|---|---|
| RF-01 | Visualizar catálogo | P0 |
| RF-02 | Seleccionar servicio | P0 |
| RF-03 | Personalizar encargo | P0 |
| RF-04 | Cargar logotipo o fotografía | P1 |
| RF-05 | Crear orden de compra | P0 |
| RF-06 | Calcular importe en servidor | P0 |
| RF-07 | Generar solicitud de pago con Pey | P0 |
| RF-08 | Recibir notificaciones de pago | P0 |
| RF-09 | Validar importe y referencia | P0 |
| RF-10 | Evitar procesamiento duplicado | P0 |
| RF-11 | Crear trabajo de producción automáticamente | P0 |
| RF-12 | Generar textos con IA | P0 |
| RF-13 | Generar material gráfico | P0 |
| RF-14 | Mostrar progreso | P0 |
| RF-15 | Almacenar archivos | P0 |
| RF-16 | Visualizar y descargar resultados | P0 |
| RF-17 | Panel administrativo de órdenes | P1 |
| RF-18 | Reintentar generación sin cobrar otra vez | P0 |
| RF-19 | Enviar resultado por correo | P1 |
| RF-20 | Gestionar cuentas de clientes | P2 |
| RF-21 | Guardar perfiles de marcas | P2 |
| RF-22 | Publicar directamente en redes | P2 |

### 6.5 Requerimientos no funcionales
| ID | Requerimiento |
|---|---|
| RNF-01 | Diseño adaptable a móviles y computadoras |
| RNF-02 | Credenciales de APIs exclusivamente en servidor |
| RNF-03 | HTTPS |
| RNF-04 | Procesamiento idempotente de eventos |
| RNF-05 | Estados visibles sin recargar |
| RNF-06 | Registro de errores de pago y generación |
| RNF-07 | Protección de archivos contra acceso no autorizado |
| RNF-08 | Fallos de IA no provocan otro cobro |
| RNF-09 | No almacenar credenciales bancarias |
| RNF-10 | Catálogo extensible sin rediseñar pagos |

## 7. Módulos
| Módulo | Función |
|---|---|
| Catálogo | Servicios y precios |
| Encargos | Instrucciones del cliente |
| Pagos | Solicitudes y confirmaciones CoDi |
| Producción | Trabajos de generación con IA |
| Entregas | Almacenamiento y resultados |
| Administración | Supervisión de órdenes y errores |

## 8. Diseño de pantallas
Identidad profesional para negocios, no un chatbot genérico.

1. **Landing:** beneficios, ejemplos y catálogo.
2. **Configuración:** formulario dinámico, datos, promoción, colores y estilo.
3. **Checkout:** resumen, importe y solicitud CoDi.
4. **Fábrica:** progreso en tiempo real.
5. **Entrega:** vista previa, textos y descarga.
6. **Centro de control (P1):** órdenes, pagos, producción y errores.

## 9. Arquitectura técnica
| Tecnología | Uso |
|---|---|
| Next.js App Router | Full stack |
| TypeScript | Lógica y tipado |
| Tailwind CSS | Estilos |
| shadcn/ui | Componentes |
| Supabase PostgreSQL | Base de datos |
| Supabase Realtime | Seguimiento |
| Supabase Storage | Archivos |
| Inngest | Trabajos asíncronos |
| OpenAI API | Textos e imágenes |
| Pey API | Pagos CoDi |
| Vercel | Despliegue |
| Claude Code | Desarrollo asistido |

```mermaid
sequenceDiagram
    participant C as Cliente
    participant N as Next.js
    participant P as Pey
    participant D as Supabase
    participant W as Worker
    participant A as IA
    C->>N: Solicitar encargo
    N->>D: Registrar orden
    N->>P: Solicitar pago CoDi
    P-->>C: Solicitud bancaria
    C->>P: Autorizar pago
    P->>N: Notificación de pago
    N->>N: Validar pago
    N->>D: Confirmar y registrar trabajo
    N->>W: Activar producción
    W->>A: Generar contenido
    A-->>W: Resultados
    W->>D: Guardar archivos y estado
    D-->>C: Actualización Realtime
    C->>N: Descargar campaña
```

Separar recepción del webhook y generación de contenido para no bloquear la respuesta bancaria.

## 10. Base de datos
| Tabla | Campos principales | Responsabilidad |
|---|---|---|
| services | id, name, price_cents | Catálogo |
| orders | id, service_id, brief, status, amount_cents, access_token_hash | Encargo |
| payments | id, order_id, provider_reference, status | Intentos de pago |
| generation_jobs | id, order_id, status, attempts | Producción y errores |
| deliverables | id, job_id, type, storage_path | Resultados |

```mermaid
erDiagram
    SERVICES ||--o{ ORDERS : ofrece
    ORDERS ||--o{ PAYMENTS : registra
    ORDERS ||--o| GENERATION_JOBS : activa
    GENERATION_JOBS ||--o{ DELIVERABLES : produce
```

`brief` será JSONB para permitir diferentes entradas según el servicio.

```json
{
  "business_name": "Burger House",
  "industry": "restaurant",
  "promotion": "2 hamburguesas por $149",
  "target_audience": "Jóvenes y familias",
  "tone": "juvenil",
  "brand_colors": ["#EA580C", "#18181B"],
  "platforms": ["instagram", "facebook"],
  "language": "es-MX"
}
```

### Estados
```mermaid
stateDiagram-v2
    [*] --> PENDING_PAYMENT
    PENDING_PAYMENT --> PAID
    PENDING_PAYMENT --> EXPIRED
    PAID --> QUEUED
    QUEUED --> PROCESSING
    PROCESSING --> COMPLETED
    PROCESSING --> FAILED
    FAILED --> QUEUED: Reintento sin cobro
```

## 11. Motor de inteligencia artificial
Generación híbrida: IA para concepto creativo, textos y fondo; composición programática mediante HTML/SVG y Sharp para nombres, precios, colores y promociones exactos. Usar fotografías reales del negocio cuando estén disponibles para evitar representaciones engañosas.

| Etapa | Resultado |
|---|---|
| Validación | Datos del negocio comprobados |
| Estrategia creativa | Concepto de campaña |
| Copywriting | Textos, hashtags y CTA |
| Generación visual | Fondo o recurso gráfico |
| Composición | Diseño con información exacta |
| Empaquetado | Archivos descargables |

## 12. Estructura del proyecto
```text
impulso-ai/
├── app/
│   ├── page.tsx
│   ├── servicios/[slug]/
│   ├── encargo/[id]/
│   ├── checkout/[id]/
│   ├── produccion/[id]/
│   ├── entrega/[id]/
│   ├── admin/
│   └── api/
│       ├── orders/
│       ├── payments/
│       ├── webhooks/pey/
│       └── inngest/
├── components/
│   ├── ui/
│   ├── catalog/
│   ├── orders/
│   ├── payments/
│   ├── production/
│   └── deliverables/
├── lib/
│   ├── supabase/
│   ├── pey/
│   ├── ai/
│   ├── validations/
│   └── security/
├── inngest/
│   ├── client.ts
│   └── functions/generate-campaign.ts
├── templates/restaurant/
├── types/
└── supabase/migrations/
```

## 13. Reglas de negocio
| ID | Regla |
|---|---|
| RN-01 | No iniciar producción sin pago confirmado |
| RN-02 | Precio determinado en servidor |
| RN-03 | Referencia de pago confirmada única |
| RN-04 | Una orden pagada tiene un único trabajo lógico |
| RN-05 | Webhooks repetidos no crean trabajos adicionales |
| RN-06 | Importe confirmado coincide con orden |
| RN-07 | Reintentos de generación sin nuevo cobro |
| RN-08 | Completar solo cuando los entregables estén almacenados |
| RN-09 | No alterar precios o promociones proporcionados |

Confirmar pago y crear trabajo en una transacción de base de datos. Recuperar trabajos pendientes si falla el envío al ejecutor asíncrono.

## 14. Pruebas de aceptación
- [ ] Configurar un encargo.
- [ ] Calcular importe correctamente en servidor.
- [ ] Generar solicitud real mediante Pey.
- [ ] Recibir y verificar confirmación bancaria.
- [ ] Impedir generación sin pago.
- [ ] Notificación duplicada no genera dos encargos.
- [ ] Generar textos personalizados con IA.
- [ ] Generar imagen publicitaria.
- [ ] Actualizar progreso en tiempo real.
- [ ] Descargar resultados.
- [ ] Reintentar error sin pagar nuevamente.
- [ ] Rechazar autorización ante importe incorrecto.

## 15. Plan de desarrollo
| Fecha | Fase | Horas | Tareas |
|---|---|---:|---|
| 9 dic. | Infraestructura y pagos | 3 | Next.js, Supabase, credenciales, primer pago real y webhook |
| 10 dic. | Experiencia de compra | 4 | Landing, catálogo, formulario, base de datos y checkout |
| 11 dic. | Fábrica de IA | 5 | Textos, imágenes, plantillas, trabajos asíncronos y almacenamiento |
| 12 dic. | Integración completa | 5 | Realtime, entrega, diseño, errores y despliegue |
| 13 dic. | Presentación | 3 | Pruebas finales, pitch, video y documentación |
| 14 dic. | Margen | — | Imprevistos |

Total estimado: 20 horas. La fecha anunciada de cierre es el 15 de diciembre de 2026. Verificar horario y requisitos de entrega.

## 16. Pitch para el jurado
En México, miles de pequeños negocios necesitan promocionar sus productos todos los días, pero no todos cuentan con un diseñador o con el presupuesto para contratar una agencia de marketing.

Por eso creamos Impulso AI, una fábrica de encargos digitales que combina inteligencia artificial y pagos mediante CoDi.

Imaginemos que somos propietarios de un restaurante y queremos promocionar una oferta para este fin de semana.

Seleccionamos una campaña publicitaria, proporcionamos los datos del negocio y realizamos el pago.

Aquí es donde comienza la automatización.

Gracias a la API de Pey, nuestro sistema recibe la confirmación del pago y activa automáticamente una orden de producción.

La inteligencia artificial genera una estrategia creativa, textos publicitarios y material visual personalizado. Todo el proceso puede seguirse en tiempo real.

Finalmente, el negocio recibe una campaña lista para publicar en sus redes sociales.

Sin suscripciones, sin validaciones manuales y sin intermediarios.

Con Impulso AI, un pago no representa el final de una compra, sino el comienzo de un proceso de producción automatizado.

## 17. Alcance definitivo
**Incluido:** landing, catálogo, un producto funcional, personalización, pago real CoDi, generación automática, seguimiento en vivo y descarga.

**Fuera del MVP:** suscripciones, aplicación móvil nativa, marketplace, editor avanzado, publicación automática, múltiples roles, facturación fiscal y resto del catálogo.

## 18. Siguientes pasos y dependencias
1. Consolidar este PRD.
2. Crear esquema SQL de Supabase.
3. Preparar CLAUDE.md con instrucciones y reglas.
4. Preparar prompts por fases para Claude Code.
5. Implementar y probar el recorrido real.

### Integración Pey: pendientes críticos
- Obtener credenciales y verificar acceso a una cuenta de pruebas o cobros reales.
- Confirmar esquema exacto de `/codi/pn`, autenticación de webhooks y mecanismo oficial de verificación del pago.
- Verificar si `/codi/qr` es admisible o si las bases exigen notificaciones push.
- Probar notificaciones bancarias antes de la demo.
- Confirmar importes mínimos, costos de Pey e IA, criterios del jurado y formato de entrega.

Referencias: [Documentación Pey](https://docs.pey.mx/) y [Portal Pey](https://portal.pey.mx/). No se han verificado credenciales ni ejecutado pruebas reales en esta fase.

La fábrica será el núcleo extensible del producto; posteriormente podrán incorporarse hoteles, inmobiliarias, barberías, gimnasios y otros negocios.
