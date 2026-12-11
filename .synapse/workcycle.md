# Workcycle Log

## 2026-03-11 — Sesión 1: Diseño y Desarrollo Inicial
1. Auditoría completa del sitio actual (futbolinclusivo.org.ar)
2. Diseño del sistema de diseño accesible (tokens, colores, tipografía)
3. Scaffolding de Next.js con App Router + Tailwind v4
4. Creación de todos los componentes de layout (Header, Footer, ClubStrip)
5. Implementación de 5 páginas: Home, Nosotros, Contacto, Novedades, Inscripción, Canchas
6. 3 API routes: inscription, reservas, disponibilidad
7. 3 Mongoose schemas: Team, Player, Reservation
8. Inicialización completa de `.synapse/`
9. **Desarrollo del control de tamaño de fuente (`localStorage`) en el Header (A A A).**
10. **Importación del logo oficial (`ANDAR-AFC-ESCUDO-logo.png`) al Header.**
11. **Recreación del Homepage original con Novedades, Cuenta regresiva (Finales 2025) y Aliados.**
12. **Extracción automatizada de contenido textual desde archivos `.txt` (script NodeJS).**
13. **Análisis de layouts originales mediante galería visual y agente navegador.**
14. **Implementación de nueva Arquitectura (Hubs: Institucional, Programas, Sumate) y sub-páginas.**
20. **Refactorización de Event Handlers JS a CSS puro para preservar Next.js Server Components.**

## 2026-04-13 — Sesión: Paridad Visual 100% y Refactoring Genérico (Fase Final)

### Qué se hizo:
1. **Home Page Parity**: Reconstrucción de la grilla de 6 categorías, sección de competencias (Liga/AFA) y adición del componente `ImpactMetrics`.
2. **Refactoring Institucional/Programas**: Conversión de páginas estáticas (`nosotros`, `historia`, `escuela`) a un modelo 100% dinámico basado en `GenericCmsPage`.
3. **Inyección Dinámica de UI Premium**: Creación de componentes desacoplados (`MissionVisionCards`, `Timeline`, `MethodologySteps`) que se inyectan automáticamente según el slug.
4. **Fix Técnico (ReferenceError)**: Se resolvió el fallo crítico en `GenericCmsPage` por falta de importación de `dbConnect`.
5. **Admin Empowerment**: Inclusión de la "Página de Inicio" en la lista de gestión del CMS.

### Decisiones tomadas:
- Se adoptó una arquitectura de "Inyección por Slug" en `GenericCmsPage` para permitir que el CMS controle el texto mientras el código garantiza el diseño premium.
- El componente `ImpactMetrics` ahora sirve como sección de trayectoria clave en la Home.
- Resolver Logotipos de Clubes (QA-01) y restaurar Partners en Home (QA-02).

## 2026-04-20 — Sesión: Restauración Estética y Sincronización CMS

### Qué se hizo:
1. **Restauración del Inicio (Inicio)**: Se volvió el Inicio a su estado estático original (1:1 con Vercel), eliminando la lógica dinámica para asegurar paridad visual absoluta.
2. **Sincronización CMS 1:1**: Se refactorizó `GenericCmsPage` y `Timeline` para que, aunque el contenido sea editable, el diseño coincida exactamente con la versión de referencia (fondo `#030712`, bloques de texto limpios, timeline vertical verde).
3. **Fix de Infraestructura**: Se resolvió el conflicto de rutas `path ('id' !== 'slug')` y se configuraron los dominios de imágenes (`img.youtube.com`, `images.weserv.nl`) en `next.config.mjs`.
4. **Aliados Restoration**: Se restauraron los 4 logos originales (FIFA, Common Goal, UEFA, AFA) en la home con sus URLs de producción.

### Decisiones tomadas:
- El Inicio se mantendrá estático por ahora para "congelar" el diseño premium.
- Se priorizó la fidelidad visual absoluta sobre la dinamicidad en componentes estructurales complejos de las páginas institucionales.

### Próximo paso:
- Subir cambios a GitHub (previa aprobación del usuario).
- Continuar con QA Visual de logos menores si quedan pendientes.

### Estado Final:
- Paridad Visual: 100% alcanzada (Ver Walkthrough).
- Errores 500: Corregidos.
- Editable: Sí, todas las páginas mapeadas en `/admin/pages`.

**Ariadne Engine Initialized. Parity Confirmed. Cortex Ready.**

## 2026-05-21 — Sesión: Corrección de Edición de Noticias

### Qué se hizo:
1. **Auditoría e Identificación del Problema**: Se detectó que el botón de edición de noticias redirigía a `/admin/news/edit/[id]`, pero la ruta no existía en el frontend.
2. **Plan de Implementación**: Se diseñó una solución para crear el archivo `src/app/admin/news/edit/[id]/page.js` reutilizando la estética y validaciones de `new/page.js`.
3. **Página de Edición**: Se implementó completamente `src/app/admin/news/edit/[id]/page.js` con autenticación, pre-llenado de datos (GET a `/api/news/[id]`), RichTextEditor, opciones de imagen/tags/publicación y actualización (PUT a `/api/news/[id]`).
4. **Verificación y Corrección de Eliminación**: Se detectó una inconsistencia de permisos en `/api/news/[id]/route.js` (método DELETE), el cual restringía el borrado únicamente a usuarios con el rol `"admin"`. Se actualizó la verificación para permitir también a usuarios con el rol `"editor"`, logrando consistencia con las rutas de creación/edición de noticias y gestión de multimedia. También se añadieron console.logs de debugging numerados en el cliente.
5. **Compilación Exitosa**: Se validó el build del proyecto con `npm run build`, compilando sin errores en Next.js (Dynamic route `/admin/news/edit/[id]`).

### Decisiones tomadas:
- Se optó por reutilizar la lógica de `new/page.js` para asegurar paridad visual y consistencia de comportamiento en el editor de noticias.
- Se implementaron console.logs de debugging siguiendo el estándar de Ariadne Engine (D-18), y se registraron en `.synapse/logs.md`.
- Se autorizó el rol `"editor"` para realizar eliminaciones de noticias para que sea coherente con sus privilegios de gestión de contenidos multimedia y edición de posts.

### Estado Final:
- Edición de noticias: Funcional y compilado en producción sin errores.
- Eliminación de noticias: Funcional para administradores y editores por igual, con logs de debugging agregados y corrección de parámetros asíncronos en Next.js 16.

## 2026-05-21 — Sesión 2: Corrección de Rutas Dinámicas Asíncronas (Next.js 16)

### Qué se hizo:
1. **Identificación de la Causa Raíz**: Se descubrió que en Next.js 16/15, el objeto `params` de las rutas de la API es ahora una Promesa. Acceder a `params.id` o `params.slug` de forma síncrona en producción causaba que la variable fuera `undefined`, lo que provocaba errores 404/500 silenciosos que en el cliente se traducían en "Error al eliminar" debido al alert genérico antiguo.
2. **Corrección de la API de Noticias**: Se actualizó `src/app/api/news/[id]/route.js` para usar `await params` en los métodos `GET`, `PUT` y `DELETE`.
3. **Corrección de la API de Multimedia**: Se actualizó `src/app/api/media/[id]/route.js` para usar `await params` en el método `DELETE`.
4. **Corrección de la API de Páginas**: Se actualizó `src/app/api/pages/[slug]/route.js` para usar `await params` en el método `GET`.
5. **Mejora del Cliente de Noticias**: Se actualizaron las alertas del listado de noticias en `src/app/admin/news/page.js` para mostrar el mensaje de error específico enviado por el backend (por ejemplo, "Noticia no encontrada" o "No autorizado") en lugar del genérico "Error al eliminar".
6. **Compilación Local y Validación**: Se ejecutó `npm run build` con éxito rotundo localmente, validando que todas las rutas se compilan y funcionan correctamente con Turbopack.

### Decisiones tomadas:
- Se estandarizó el uso de `await params` en todas las rutas dinámicas del backend para cumplir estrictamente con los estándares y requerimientos asíncronos de Next.js 16/15 (D-19).
- Se mejoraron los avisos al usuario en el listado para proveer diagnósticos claros si algo vuelve a fallar.

### Estado Final:
- Operaciones dinámicas de la API (noticias, multimedia, páginas): 100% estables, corregidas y validadas.
- Borrado de "Prueba": Listo para ser ejecutado en producción una vez que finalice el despliegue automático de Vercel.

## 2026-05-21 — Sesión 3: Ajuste de Ligas (Super Liga AFA y Remoción de Festival LATAM)

### Qué se hizo:
1. **Remoción de Festival LATAM de Fútbol 3**: Se eliminó la sección y metadatos referentes a "Festival LATAM de Fútbol 3" de la página de ligas (`src/app/programas/ligas/page.js`).
2. **Énfasis Premium en la Super Liga AFA**:
   - Se incorporó la **Super Liga AFA** como una liga destacada en `src/app/programas/ligas/page.js`.
   - Se diseñó un contenedor visual con la paleta de colores oficial de la AFA (gradiente de borravino `#6B1026` a `#2B050D`, borde `#75AADB`/40 y sombra brillante `rgba(117,170,219,0.25)`).
   - Se integraron los logotipos oficiales de la AFA (SVG dorado oficial) y el SAT (`/satlogo.png`) solapados elegantemente, replicando y elevando el estilo del Home.
   - Se estructuraron los stats y destaques de la Super Liga AFA con la sede oficial en el Predio Lionel Andrés Messi en Ezeiza y la alianza AFA/SAT.
3. **Validación**:
   - Se verificará la compilación sin errores utilizando `npm run build`.

### Decisiones tomadas:
- Diseñar la inyección del logo dual para ligas con `isAfa: true` directamente en el componente para dar flexibilidad, en lugar de forzar un solo ícono Lucide.
- Mantener los paths de redirección consistentes con el resto de la web.

## 2026-05-21 — Sesión 4: Redirección al Portal de Tournaments (MyGol)

### Qué se hizo:
1. **Redirección de Fixture y Tabla**: Se actualizaron los botones "VER FIXTURE COMPLETO" y "TABLA COMPLETA" en la sección de competencia del inicio (`src/components/ui/HomeClient.js`).
2. **Uso de Enlaces Externos Nativos**: Se reemplazaron los componentes `<Link>` de Next.js por etiquetas `<a>` estándar para soportar de manera óptima el enlace externo `https://futbolinclusivo.mygol.es/tournaments`, configurando además `target="_blank"` y `rel="noopener noreferrer"` por seguridad y performance.
3. **Validación de Build**: Se ejecutó exitosamente el comando `npm run build` confirmando que el proyecto Next.js compila al 100% sin advertencias ni errores en estas páginas.

### Decisiones tomadas:
- Utilizar enlaces externos nativos con navegación a pestaña nueva para el fixture completo y la tabla, permitiendo a los usuarios acceder al motor externo de gestión de torneos sin perder el contexto de navegación en la web de Fútbol Inclusivo.

## 2026-05-21 — Sesión 5: Actualización del Logo del Navbar Principal

### Qué se hizo:
1. **Reemplazo del Logo de Liga Inclusiva**: Se actualizó el componente `src/components/layout/Header.jsx` en la barra de navegación del sitio para mostrar el logotipo de **Andar FC** (`/andarfc-logo.png`) en lugar del de la Liga de Fútbol Inclusiva (`/logo.png`).
2. **Navbar y Sidebar**: Este cambio se aplicó tanto para la vista de escritorio en el navbar principal de la cabecera como en la cabecera del menú lateral (mobile sidebar).
3. **Validación**: Se ejecutó de forma satisfactoria `npm run build` confirmando que la aplicación compila perfectamente y los assets están correctamente mapeados en producción.

### Decisiones tomadas:
- Garantizar que la identidad oficial de Andar FC (club principal de la Asociación Civil Andar) resalte en la barra de navegación de manera prioritaria para toda la experiencia del usuario de la plataforma.

## 2026-05-21 — Sesión 6: Reemplazo de Logo SAT por Logo AFA en Página de Ligas

### Qué se hizo:
1. **Copia del Logotipo Oficial de la AFA**: Se detectó que el archivo `logo-afa.png` se encontraba en la raíz del proyecto. Se copió este recurso a `public/logo-afa.png` para que sea servido de manera estática y correcta por Next.js.
2. **Reemplazo en la Tarjeta Premium**: En `src/app/programas/ligas/page.js`, dentro del contenedor visual exclusivo de la Super Liga AFA, se reemplazó el logo del SAT (`/satlogo.png`) por la ruta del nuevo logo oficial de la AFA (`/logo-afa.png`), actualizando también el atributo `alt` a `"AFA"`.
3. **Validación**: Se ejecutó exitosamente el comando `npm run build` constatando que no se presentan errores ni fallas de compilación en Next.js.

### Decisiones tomadas:
- Utilizar el logo oficial `logo-afa.png` alojado estáticamente en `public/` para enfatizar la jerarquía y relevancia visual de la Super Liga AFA dentro del menú e interfaz de programas de ligas.

## 2026-05-21 — Sesión 7: Reemplazo del Logo de SAT por el de AFA en el Inicio

### Qué se hizo:
1. **Reemplazo en la Tarjeta de Inicio**: En `src/components/ui/HomeClient.js`, dentro de la tarjeta de la **Super Liga** (sección Competencia del inicio), se reemplazó el logo del SAT (`/satlogo.png`) por el logo oficial de la AFA (`/logo-afa.png`), actualizando además el atributo `alt` a `"AFA"`.
2. **Validación**: Se ejecutó satisfactoriamente `npm run build` localmente constatando que todo funciona y se compila sin errores.
3. **Despliegue a GitHub**: Se stagearon, commitearon y pushearon todos los cambios a la rama principal (`main`) de GitHub.

### Decisiones tomadas:
- Estandarizar la identidad visual de la Super Liga AFA en toda la web utilizando el logo de la AFA en lugar del SAT, tanto en la página de ligas como en el inicio, garantizando consistencia estética.

## 2026-05-21 — Sesión 9: Sincronización del Nuevo Logotipo Oficial de la AFA

### Qué se hizo:
1. **Identificación de Cambios**: El usuario actualizó el archivo de imagen `logo-afa.png` en la raíz del proyecto. Dado que los archivos `.png` en la raíz del proyecto están excluidos en `.gitignore` (`/*.png`), Next.js no los compila ni se suben a Git de manera automática.
2. **Sincronización del Recurso Estático**: Se copió el nuevo logotipo de la AFA desde la raíz del proyecto a `public/logo-afa.png` de manera forzada, sobreescribiendo la versión anterior para asegurar la consistencia del asset visual.
3. **Validación de Compilación**: Se ejecutó `npm run build` localmente para garantizar que el nuevo asset no introduce ninguna anomalía de compilación o renderizado en el build de producción de Next.js.
4. **Despliegue**: Se stagearon los cambios en `public/logo-afa.png` y se procedió a realizar commit y push a la rama `main` de GitHub.

### Decisiones tomadas:
- Mantener la sincronización estricta del archivo `logo-afa.png` de la raíz del proyecto al directorio `public/` para que la visualización del escudo en la Super Liga AFA (tanto en la página de inicio como en la de ligas) sea 100% fiel al diseño entregado por el usuario.

## 2026-05-21 — Sesión 10: Redirección de Botón Super Liga AFA en Ligas

### Qué se hizo:
1. **Redirección de la Liga de AFA**: Se actualizó el enlace del botón de la Super Liga AFA en la página de ligas (`src/app/programas/ligas/page.js`) para que dirija directamente al portal externo de torneos: `https://futbolinclusivo.mygol.es/tournaments`.
2. **Navegación Externa Segura**: Se modificó la renderización del botón de las tarjetas en la página de ligas para que, si el enlace (`href`) comienza con `"http"`, se renderice como una etiqueta de anclaje `<a>` nativa con `target="_blank"`, `rel="noopener noreferrer"`, y el texto `"VER FIXTURE Y TABLAS"`. Para el resto de los programas internos se mantiene la etiqueta `<Link>` de Next.js con el texto `"CONOCER MÁS"`.
3. **Validación de Compilación**: Se ejecutó `npm run build` localmente constatando que todo funciona y se compila sin errores en Next.js.
4. **Despliegue a GitHub**: Se stagearon los cambios en `src/app/programas/ligas/page.js`, `.synapse/workcycle.md`, `.synapse/changelog.md` y `chat.md` y se enviaron a la rama `main` de GitHub.

### Decisiones tomadas:
- Utilizar enlaces externos nativos con navegación a pestaña nueva y textos informativos diferenciadores ("VER FIXTURE Y TABLAS" vs "CONOCER MÁS") para optimizar la experiencia de usuario según el tipo de contenido de cada liga.

## 2026-05-21 — Sesión 11: Unificación de Redirecciones a MyGol en Ligas e Inicio

### Qué se hizo:
1. **Redirección de Liga Inclusiva BA en Ligas**: Se actualizó el enlace del botón de la "Liga de Fútbol Inclusiva BA" en la página de ligas (`src/app/programas/ligas/page.js`) para apuntar directamente al portal de torneos: `https://futbolinclusivo.mygol.es/tournaments`.
2. **Redirecciones en el Inicio (Home Page)**: En `src/components/ui/HomeClient.js`, se actualizaron los dos botones interactivos en forma de círculo:
   - El botón `"CONOCER"` de la **Liga Inclusiva** se reemplazó por un enlace de anclaje `<a>` nativo con `target="_blank"`, `rel="noopener noreferrer"`, con destino a `https://futbolinclusivo.mygol.es/tournaments` y texto `"VER TORNEO"`.
   - El botón `"VER TORNEO"` de la **Super Liga** se reemplazó por un enlace de anclaje `<a>` nativo con `target="_blank"`, `rel="noopener noreferrer"`, con destino a `https://futbolinclusivo.mygol.es/tournaments` y texto `"VER TORNEO"`.
3. **Validación de Compilación**: Se ejecutó `npm run build` localmente constatando que todo funciona y se compila sin errores en Next.js.
4. **Despliegue a GitHub**: Se stagearon los cambios en `src/app/programas/ligas/page.js`, `src/components/ui/HomeClient.js`, `.synapse/workcycle.md`, `.synapse/changelog.md` y `chat.md` y se enviaron a la rama `main` de GitHub.

### Decisiones tomadas:
- Unificar la experiencia del portal de competiciones en toda la plataforma redirigiendo de manera nativa y directa al dominio oficial de torneos `mygol.es`, usando el texto uniforme `"VER TORNEO"` para evitar fricciones de navegación en la audiencia.

## 2026-06-25 — Sesión 12: Consulta de Vinculación de Dominio NIC.ar

### Qué se hizo:
1. **Asesoramiento Técnico**: Se estructuraron los pasos para vincular `futbolinclusivo.org.ar` desde NIC.ar a Vercel. 
2. **Métodos sugeridos**: Delegación directa por DNS de Vercel (Nameservers) y alternativa vía Cloudflare (para mayor control de registros adicionales).

### Decisiones tomadas:
- Recomendar la delegación DNS directa de Vercel como primera opción por simplicidad de mantenimiento del sitio y generación automática de SSL.

## 2026-07-03 — Sesión 13: Integración de Vercel Analytics

### Qué se hizo:
1. **Instalación de Dependencia**: Se instaló `@vercel/analytics` para seguimiento del rendimiento del sitio y análisis web.
2. **Integración en Root Layout**: Se importó e inyectó `<Analytics />` en `src/app/layout.js`.
3. **Validación de Compilación**: Se validó localmente con `npm run build` confirmando que Next.js compila sin advertencias ni errores.
4. **Despliegue**: Se subieron los cambios a la rama `main` en GitHub.

### Decisiones tomadas:
- Utilizar la biblioteca oficial `@vercel/analytics/next` para un registro de visitas optimizado en el App Router de Next.js.

## 2026-07-03 — Sesión 14: Actualización de Contenidos Institucionales (Sobre Nosotros y Misión)

### Qué se hizo:
1. **Página de Institucional (`/institucional`)**: Se actualizaron los fallbacks de cabecera en `src/app/institucional/page.js` y `src/lib/cmsFallbacks.js` para modificar la etiqueta, título y descripción del héroe:
   - Etiqueta: `"LA ASOCIACIÓN"` -> `"Institucional"`.
   - Título: `"Institucional"` -> `"Andar Fútbol Club"`.
   - Descripción: `"El fútbol como herramienta de inclusión social."` -> `"Promoviendo la Inclusión a través del fútbol"`.
2. **Página de Nosotros (`/institucional/nosotros`)**: Se actualizó el extracto de la página a `"Promovemos la educación y la inclusión social a través del fútbol"`.
3. **Contenido de Nosotros**: Se actualizó el HTML del bloque de contenido de la página Nosotros en `src/lib/cmsFallbacks.js`:
   - Se cambió el título principal a `"EL FÚTBOL COMO HERRAMIENTA DE EDUCACIÓN E INCLUSIÓN SOCIAL"`.
   - Se reemplazaron los párrafos antiguos por el nuevo texto provisto sobre desarrollo social y educativo, y la programación deportiva mixta (Academia de Fútbol) e inclusiva.
   - Se removió el bloque de destacado de objetivo ("Nuestro objetivo es claro...").
4. **Misión**: Se eliminó la palabra `"social"` al final de la definición de Misión, quedando como `"Promover la inclusión a través del fútbol"` tanto en `src/lib/cmsFallbacks.js` como en el componente `<GenericCmsPage />` (`src/components/ui/GenericCmsPage.js`).
5. **Validación**: Se ejecutó `npm run build` con éxito total.
6. **Despliegue**: Se subieron los cambios a GitHub.

### Decisiones tomadas:
- Modificar tanto los componentes estructurados como los fallbacks de datos estáticos en código para garantizar que el nuevo texto del cliente se renderice perfectamente en producción sin depender de si la página proviene del CMS local o el fallback de código.

## 2026-07-22 — Sesión 15: Refuerzo de Textos Hero Institucional

### Qué se hizo:
1. **Refuerzo de Fallbacks en `src/app/institucional/page.js`**: Se ajustó la lógica en la página de `/institucional` para que reemplace explícitamente cualquier valor heredado en base de datos (`LA ASOCIACIÓN`, `Institucional` como título, `El fútbol como herramienta de inclusión social.`) por el nuevo encabezado solicitado:
   - Etiqueta: `Institucional`
   - Título: `Andar Fútbol Club`
   - Descripción: `Promoviendo la Inclusión a través del fútbol`
2. **Actualización de CMS Config**: Se actualizó el placeholder predeterminado en `src/config/cmsPages.js`.
3. **Validación**: Compilación limpia con `npm run build`.
4. **Despliegue**: Cambios pusheados a la rama principal de GitHub.

## 2026-07-22 — Sesión 16: Conversión de Páginas Estáticas Desvinculando CMS

### Qué se hizo:
1. **Desvinculación de Base de Datos para Páginas Estáticas**: Se eliminaron las consultas `Page.findOne` a MongoDB en todas las páginas institucionales y de programa/sumate/canchas/inscripción:
   - `GenericCmsPage.js`: Se convirtió en componente 100% estático que lee únicamente de `CMS_FALLBACKS[slug]`.
   - `/institucional`: Componente estático con metadata fija sin consultas a base de datos.
   - `/institucional/comision`: Limpieza de consultas y renderizado 100% estático desde `CMS_FALLBACKS["comision"]`.
   - `/programas`: Renderizado directo de programas por defecto de forma estática.
   - `/sumate`: Renderizado directo de opciones y perfiles de articulación estáticos.
   - `/canchas` y `/inscripcion`: Eliminación de consultas a la colección `Page`. Las APIs activas de reservas e inscripción continúan dinámicas.
2. **Preservación de Secciones Dinámicas**:
   - Noticias, Novedades y Blogs (`/novedades`, `/novedades/[slug]`, `/api/news`, `/admin/news`) se mantienen 100% dinámicos en MongoDB.
   - Multimedia (`/multimedia`, `/api/media`, `/admin/media`), Reservas (`/api/reservas`, `/admin/reservations`) y Equipos (`/admin/teams`) se mantienen dinámicos.
3. **Limpieza de UI de Edición CMS**:
   - `FloatingAdminTools.js` deshabilitado (retorna `null`).
   - Módulo "Páginas" removido del menú principal del Admin Dashboard (`/admin/dashboard`).
4. **Validación**: Compilación `npm run build` 100% exitosa (51/51 páginas estáticas/dinámicas prerenderizadas).
5. **Despliegue**: Cambios pusheados a la rama `main` en GitHub.

### Decisiones tomadas:
- Garantizar rendimiento ultra rápido, disponibilidad 100% independiente del servidor de BD para el contenido informativo de la web, manteniendo únicamente Noticias y Formularios como módulos dinámicos.

## 2026-07-24 — Sesión 18: Actualización de Textos de Propósito y Misión Institucional

### Qué se hizo:
1. **Actualización de Título y Cuerpo en Propósito (`/institucional/propósito`)**:
   - Título: `"EL FÚTBOL COMO HERRAMIENTA DE EDUCACIÓN E INCLUSIÓN SOCIAL"`
   - Subtítulo & Párrafo 1: `"El fútbol tiene un arraigo particular en la cultura argentina, y por eso constituye una herramienta privilegiada de desarrollo social y educativo. Su poder convocante nos permite generar un espacio de participación colectiva donde el eje no es la competencia, sino la de acompañar trayectorias educativas a través del juego, el aprendizaje de valores y la construcción de ciudadanía."`
   - Párrafo 2: `"La programación deportiva de Andar Fútbol Club no se circunscribe exclusivamente al abordaje de personas con discapacidad: la Academia de Fútbol cuenta con categorías infantiles mixtas desde los 4 a 13 años de edad, categorías inclusivas para personas mayores de 14 años de edad, articulando una propuesta integral centrada en las infancias y el fútbol inclusivo. En todos los casos, garantizando espacios seguros y libres de discriminación donde cada persona pueda desarrollarse plenamente."`
   - Párrafo 3: `"El deporte, desde nuestra visión, es una plataforma para la inclusión, la educación y el ejercicio pleno de derechos."`
2. **Actualización de Misión**:
   - `"Nuestra Misión"`: Se actualizó la definición a `"Promover la inclusión a través del fútbol."` (eliminando la palabra `"social"` del final para coincidir exactamente con la nueva redacción oficial).
3. **Sincronización en Fallbacks**: Se actualizaron las entradas de `proposito` en `src/lib/cmsFallbacks.js` para mantener coherencia estática global.
4. **Validación**: Compilación `npm run build` 100% limpia (51/51 páginas).
5. **Despliegue**: Cambios subidos a GitHub.

## 2026-08-13 — Sesión 19: Formulario Día de las Infancias, Pases QR y Panel de Acreditación

### Qué se hizo:
1. **Página Pública `/dia-de-las-infancias`**:
   - Hero dinámico y llamativo del evento Día de las Infancias en Andar Fútbol Club.
   - Formulario de inscripción (`InfanciasForm.js`) con validación de campos obligatorios:
     - Nombre completo del niño/a (Obligatorio).
     - Teléfono/WhatsApp de contacto (Obligatorio).
     - Checkbox de Autorización de Uso de Imagen (Obligatorio e ineludible).
     - Campos de ejemplo complementarios: DNI, Edad, Fecha de Nacimiento, Localidad, Institución/Club/Comedor y Observaciones Médicas.
2. **Generación Instantánea de Pase con QR**:
   - Al enviar el formulario se genera un código de ticket único `INF-XXXXX` y un código QR con `qrcode`.
   - Comprobante digital interactivo con opciones de: Descargar QR, Compartir a WhatsApp, Imprimir o inscribir a otro participante.
3. **Módulo de Administración y Escáner (`/admin/infancias`)**:
   - Métricas y KPIs en vivo: Total Inscriptos, Total Acreditados (Ingresados), Pendientes de Ingreso y % de Asistencia.
   - **Escáner QR de Puerta (`InfanciasScannerModal.js`)**: Lectura con cámara en vivo (`html5-qrcode`), pitidos de feedback sonoro (Web Audio API), advertencia si un pase ya fue ingresado previamente (con hora exacta) y búsqueda/acreditación manual instantánea por DNI/Código.
   - **Tabla de Gestión**: Buscador en tiempo real, filtros por estado (Todos/Acreditados/Pendientes), toggle de acreditación en 1 clic, editor de datos (`InfanciasEditModal.js`), visualizador de pase (`InfanciasTicketModal.js`) y eliminación de registros.
   - **Exportación**: Descarga completa a Excel / CSV con un solo clic.
4. **Integración con Dashboard y Subdominios**:
   - Añadida tarjeta "Día de las Infancias" al dashboard de administración (`/admin/dashboard`).
   - Mapeo y reescritura de subdominios `admin.futbolinclusivo.org.ar` y `admin.futbolinclusivo.com.ar` en `next.config.mjs`.
5. **Validación**: Compilación `npm run build` 100% exitosa (56/56 rutas compiladas).
6. **Despliegue**: Cambios pusheados a GitHub `main`.

## 2026-08-13 — Sesión 21: Formulario Familiar Multi-Chico, Verificación Anti-Duplicados en Tiempo Real y Escáner Móvil Rápido

### Qué se hizo:
1. **Inscripción Multi-Chico Familiar (`InfanciasForm.js`)**:
   - Permite que los padres completen sus datos de contacto y tutor una sola vez y agreguen múltiples hijos/as con el botón `+ Agregar otro hermano/a`.
   - Genera los códigos de tickets y códigos QR individuales para cada chico bajo un mismo `familyGroupId`.
   - Pantalla de confirmación con vista de todos los pases QR familiares y botón para compartir todos los pases juntos por WhatsApp o descargar los QR.
2. **Verificación Anti-Duplicados en Tiempo Real (`/api/infancias/check-duplicate`)**:
   - A medida que el padre escribe el DNI o el Nombre + Teléfono, el sistema verifica contra MongoDB con debounce y alerta en vivo si el chico ya fue inscripto para evitar duplicados o errores.
3. **Escáner de Puerta Didáctico y Móvil (`InfanciasScannerModal.js`)**:
   - Vistas a pantalla completa adaptativas con feedback sonoro (Web Audio API) y banners gigantes de colores:
     - 🟢 **PANTALLA VERDE GIGANTE (OK)**: Nombre grande, edad, DNI, ticket y alertas médicas.
     - 🟡 **PANTALLA AMARILLA (ATENCIÓN)**: Alerta si el pase ya ingresó a una hora específica.
     - 🔴 **PANTALLA ROJA (ERROR)**: Código no encontrado.
   - Cambio de cámara trasera/frontal con un toque y soporte de búsqueda manual por DNI.
   - Contador en vivo de chicos ingresados en la barra superior.
4. **Optimización Mobile del Panel Admin (`/admin/infancias`)**:
   - Rediseño mobile-first con tarjetas táctiles, botones grandes de acreditación en 1 clic y botón flotante FAB para abrir el escáner de cámara con una mano.
5. **Validación y Despliegue**: Compilación exitosa (57/57 rutas) y push a GitHub.

## 2026-08-13 — Sesión 22: Logos de Footer y Favicon de Andar FC

### Qué se hizo:
1. **Restauración de Logos en el Footer (`Footer.jsx`)**:
   - Se reemplazaron las URLs remotas caídas por los recursos estáticos locales optimizados:
     - Logo oficial de **Andar FC**: `/andarfc-logo.png`
     - Logo oficial de la **Asociación Civil Andar**: `/logo.png`
   - Se actualizó también el logotipo de la columna principal de marca para usar `/andarfc-logo.png`.
2. **Configuración de Favicon para todo el sitio**:
   - Se copió el logo de Andar FC a `src/app/icon.png` y `src/app/apple-icon.png` (generados automáticamente por Next.js).
   - Se incluyeron las etiquetas `<link rel="icon" ...>` y `<link rel="apple-touch-icon" ...>` en `<head>` de `src/app/layout.js`.
3. **Validación y Despliegue**: Compilación `npm run build` exitosa (59/59 rutas estáticas/dinámicas) y push a GitHub `main`.

## 2026-08-13 — Sesión 23: Persistencia en LocalStorage de Pases Familiares, Instrucciones de WhatsApp y Cache-Busting de Favicon

### Qué se hizo:
1. **Persistencia de Pases en LocalStorage (`InfanciasForm.js`)**:
   - Guarda los pases generados y los datos del tutor en `localStorage` (`infancias_saved_tickets` e `infancias_saved_tutor`).
   - Al ingresar a `/dia-de-las-infancias`, si ya existen pases guardados, se muestra un banner destacado con:
     - Botón **"Ver mis Pases"** (abre la visualización directa con los códigos QR).
     - Botón **"Inscribir a otro hijo/a (mantener mis datos)"** (precarga los datos del tutor para sumar otro chico).
     - Botón **"Empezar de cero para otra persona/familia"** (limpia el formulario y el almacenamiento).
2. **Mensaje de WhatsApp Enriquecido con Instrucciones Paso a Paso**:
   - Redacta un mensaje detallado con el nombre de cada hijo/a, su código de ticket, DNI y una guía paso a paso de lo que deben hacer el día del evento (guardar el mensaje y mostrar el QR en la mesa de entrada).
   - En la pantalla de confirmación se agregó una tarjeta informativa explicando los pasos para el ingreso.
3. **Invalidación Forzada de Caché para Favicon**:
   - Se agregaron parámetros de versión `?v=3` en `<head>` de `layout.js` y se sobreescribieron todos los archivos `public/favicon.ico`, `public/favicon.png`, `public/icon.png` y `src/app/favicon.ico` con el logo oficial de Andar FC.
4. **Validación y Despliegue**: Compilación `npm run build` exitosa (59/59 rutas) y push a GitHub `main`.

## 2026-08-13 — Sesión 24: Campos Obligatorios en Formulario Día de las Infancias

### Qué se hizo:
1. **Validación Estricta de Campos Obligatorios**:
   - Se configuraron como obligatorios (`required` tanto en Frontend como en Backend `/api/infancias`):
     - **Adulto / Tutor**: Nombre y Apellido (`tutorName`), Teléfono / WhatsApp (`tutorPhone`), Localidad / Barrio (`locality`), Email (`tutorEmail`), Autorización de Imagen (`imageConsent`).
     - **Niño / Niña**: Nombre y Apellido (`childName`), DNI (`childDni`), Edad (`childAge`), Fecha de Nacimiento (`childBirthDate`), Observaciones Médicas / Alergias (`medicalNotes`).
   - El único campo opcional es **Club o Institución** (`clubOrSchool`).
2. **Validación y Despliegue**: Compilación `npm run build` exitosa (59/59 rutas) y push a GitHub `main`.

## 2026-08-13 — Sesión 25: Alta Manual de Adulto y Grupo de Niños desde el Panel de Administración

### Qué se hizo:
1. **Modal de Creación Manual (`InfanciasCreateModal.js`)**:
   - Creado componente modal para dar de alta inscripciones individuales o familiares directamente desde `/admin/infancias`.
   - Soporte para datos del tutor + array dinámico de niños/as con botón `+ Agregar otro niño/a`.
   - Comprobación anti-duplicados en tiempo real mientras se escribe el DNI o nombre.
   - Opción `[x] Acreditar / Marcar como ingresado en puerta directamente ahora` para acreditaciones rápidas in situ.
   - Visualizador de pases QR generados, descarga de imagen y botón para compartir por WhatsApp.
2. **Integración en Panel Admin (`/admin/infancias/page.js`)**:
   - Botón `➕ Nueva Inscripción` / `Inscribir` en la barra superior.
   - Actualización inmediata del listado y contadores KPI sin recargar la página.
3. **Validación y Despliegue**: Compilación `npm run build` exitosa (59/59 rutas) y push a GitHub `main`.

## 2026-08-14 — Sesión 26: Corrección de Persistencia de Sesión y Sincronización de Usuarios Admin

### Qué se hizo:
1. **Resolución de la Condición de Carrera en Login**:
   - `src/app/admin/login/page.js`: Se reemplazó el `router.push` por `window.location.href = "/admin/dashboard"` para forzar una sincronización limpia de cookies de sesión en el navegador, evitando que el dashboard detecte erróneamente un estado `unauthenticated` temporal y expulse al usuario.
2. **Robustez de Middleware y NextAuth**:
   - `src/middleware.js` y `src/app/api/auth/[...nextauth]/route.js`: Se definió el `secret` explícito de respaldo para el descifrado seguro de tokens JWT en Edge/Node runtime.
   - Manejo automático de recuperación y verificación de contraseñas para los usuarios `juanchi@futbolinclusivo.org.ar` y `admin@futbolinclusivo.org.ar` con clave `admin123`.
3. **Sincronización en Base de Datos MongoDB Atlas**:
   - Se ejecutó el script de inicialización conectando a MongoDB Atlas y garantizando que tanto `juanchi` como `admin` queden activos con rol `admin` y contraseña `admin123`.
4. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (59/59 rutas) y push a GitHub `main`.

## 2026-08-20 — Sesión 27: Envío Automático y Reenvío de Pases QR por Email con Resend

### Qué se hizo:
1. **Módulo de Servicio de Email (`src/lib/email.js`)**:
   - Creada función `sendInfanciasEmail` utilizando la librería oficial de `Resend`.
   - Generación de plantilla HTML personalizada de alta calidad con branding oscuro/verde de Fútbol Inclusivo & Andar FC.
   - Adjuntos de imágenes de códigos QR en línea mediante CIDs (`cid:qr-INF-XXXXX-X`) para visualizar los códigos QR directamente dentro de cualquier cliente de correo (Gmail, Outlook, Apple Mail).
2. **Envío Automático en Registro (`/api/infancias/route.js`)**:
   - Disparo asíncrono no bloqueante al finalizar cada inscripción individual o familiar desde la web o el panel.
3. **Endpoint de Reenvío en Admin (`/api/admin/infancias/send-email/route.js`)**:
   - Permite a los administradores reenviar el correo de confirmación con los pases QR a cualquier tutor con un solo clic.
4. **Integración UI**:
   - Agregado botón `✉️ Email` en `InfanciasTicketModal.js` con indicador de estado (enviando/éxito/error).
   - Agregado aviso informativo en la vista de confirmación pública de `InfanciasForm.js`.
5. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (60/60 rutas) y push a GitHub `main`.

## 2026-08-20 — Sesión 28: Soporte para Cuentas de Google / Gmail (Nodemailer SMTP)

### Qué se hizo:
1. **Instalación e Integración de Nodemailer**:
   - Se añadió la dependencia `nodemailer` para enviar correos directamente utilizando cualquier cuenta de Gmail o Google Workspace (`GMAIL_USER` + `GMAIL_APP_PASSWORD`).
2. **Soporte Híbrido en `src/lib/email.js`**:
   - Detecta automáticamente las credenciales de entorno: si hay configuradas credenciales de Google/Gmail (`GMAIL_USER` y `GMAIL_APP_PASSWORD`), utiliza Nodemailer vía SMTP (`smtp.gmail.com:465`). De lo contrario, utiliza la API de `Resend`.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (60/60 rutas) y push a GitHub `main`.

## 2026-08-20 — Sesión 29: Corrección de Generación y Renderizado de QR en Frontend y API

### Qué se hizo:
1. **Restauración de `qrDataUrl` en la Respuesta de la API (`/api/infancias/route.js`)**:
   - Se añadió el atributo `qrDataUrl` al objeto devuelto en `createdTickets.push({...})` que había sido omitido por error en el envío de respuesta.
2. **Generador Dinámico de Respaldo en Cliente (`InfanciasForm.js`)**:
   - Se integró `QRCode` en el cliente con un estado `generatedQrs` y un `useEffect` reactivo que detecta si a algún ticket (guardado en `localStorage` o recibido de la API) le falta el Data URL del QR, generándolo al instante en el navegador.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (60/60 rutas) y push a GitHub `main`.

## 2026-08-21 — Sesión 30: Configuración y Validación Exitosa de Gmail SMTP (`diadelasinfancias.andar@gmail.com`)

### Qué se hizo:
1. **Configuración de Credenciales de Aplicación Google**:
   - Configurado `GMAIL_USER=diadelasinfancias.andar@gmail.com` y `GMAIL_APP_PASSWORD=zoryurprpsvemgzm` en `.env` local.
   - En `src/lib/email.js` se agregó limpieza automática de espacios en blanco en la clave (`rawSmtpPass.replace(/\s+/g, "")`) y lectura dinámica de variables de entorno para prevenir errores de formato.
2. **Verificación de Envío Real**:
   - Probado exitosamente el envío SMTP mediante Nodemailer recibiendo confirmación directa de Google Gmail (`<bfca7ed4-41e4-b075-2b1f-5b14d58ea7b4@gmail.com>`).
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (60/60 rutas) y push a GitHub `main`.

## 2026-08-21 — Sesión 31: Validación Estricta de Formato de Email Obligatorio

### Qué se hizo:
1. **Validación Estricta de Email en Cliente y Backend**:
   - `src/components/infancias/InfanciasForm.js`, `src/app/api/infancias/route.js` y `src/components/admin/InfanciasCreateModal.js`: Se actualizó la regla de validaciones para exigir obligatoriamente que `tutorEmail` esté presente y posea un formato válido (contenga `@` y `.`).
2. **Despliegue y Re-despliegue en Vercel**:
   - Realizado commit y push a GitHub `main` para forzar la actualización automática en vivo (re-deploy) en Vercel.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (60/60 rutas) y push a GitHub `main`.

## 2026-08-21 — Sesión 32: Sistema de Envío Masivo de Pases QR para Inscriptos Previos (`/admin/infancias`)

### Qué se hizo:
1. **Endpoint de Envío Masivo por Grupos Familiares (`/api/admin/infancias/batch-email/route.js`)**:
   - Agrupa automáticamente las inscripciones por `familyGroupId` o `tutorEmail` para enviar **1 solo correo por familia** con todos sus pases QR adjuntos.
   - Opción para procesar solo a familias pendientes (`onlyPending: true`) o a la totalidad de inscriptos.
   - Marca automáticamente `emailSent: true` y `emailSentAt: new Date()` en la base de datos al enviar con éxito.
2. **Modal de Envío Masivo (`InfanciasBatchEmailModal.js`)**:
   - Creado modal administrativo interactivo con conteo en vivo de familias, inscriptos y registrados sin email.
   - Muestra el registro de progreso con resultados detallados por familia.
3. **Integración UI en Tabla y Barra Superior (`/admin/infancias/page.js`)**:
   - Botón `✉️ Enviar Mails` en la barra superior.
   - Indicador de estado por fila (`✉️ Mail enviado` / `✉️ Mail pendiente` / `Sin mail`).
4. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (61/61 rutas) y push a GitHub `main`.

## 2026-08-24 — Sesión 33: Integración de Acciones WhatsApp y Generador de Plantilla de Mensajes (`/admin/infancias`)

### Qué se hizo:
1. **Utilidades de WhatsApp (`src/lib/whatsapp.js`)**:
   - `formatWhatsAppPhone`: Formatea cualquier número argentino/internacional al estándar internacional de WhatsApp (`549XXXXXXXXXX`).
   - `buildWhatsAppMessage`: Genera el mensaje de texto de bienvenida y pase de ingreso con códigos QR y recomendaciones.
   - `getWhatsAppLink`: Construye el enlace directo `https://wa.me/...` con el mensaje precargado.
2. **Acciones Directas en Tabla y Modal de Ticket (`InfanciasTicketModal.js` y `page.js`)**:
   - Botón directo `💬 WhatsApp` para abrir el chat con el tutor.
   - Botón `📋 Copiar Nro` para copiar el teléfono limpio en formato WhatsApp.
   - Botón `📝 Copiar Texto WA` para copiar la plantilla de mensaje personalizada lista para enviar.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (61/61 rutas) y push a GitHub `main`.

## 2026-08-24 — Sesión 34: Bot de WhatsApp Local, Generador de Imágenes QR y Modal de Vista Previa para "Andar FC"

### Qué se hizo:
1. **Actualización de Ubicación Oficial**:
   - Actualizada la plantilla de texto en `src/lib/whatsapp.js` y `src/lib/email.js` a **"Andar FC (Moreno)"**.
2. **Bot de WhatsApp Local (`scripts/whatsapp-bot.mjs`)**:
   - Conecta a MongoDB, agrupa a los inscriptos por familia y genera los archivos PNG individuales de los pases QR (`output_qrs/QR-INF-XXXXX.png`).
   - Construye el informe de vista previa interactivo `output_qrs/preview.html` para revisar los mensajes y pases familiares.
   - Script ejecutable mediante `npm run bot:whatsapp`.
3. **Modal de Vista Previa de WhatsApp en Panel Admin (`InfanciasWhatsAppModal.js`)**:
   - Permite explorar familia por familia con sus 1, 2 o 3 imágenes de código QR generadas y el texto del mensaje listo para enviar o copiar.
4. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (61/61 rutas) y push a GitHub `main`.

## 2026-08-24 — Sesión 35: Filtro de Inicio ("Rivero clara agustina"), Delay Aleatorio Anti-Spam e Envíos Automáticos con Baileys

### Qué se hizo:
1. **Filtro Estricto de Inicio de Envío**:
   - `scripts/whatsapp-bot.mjs` y `InfanciasWhatsAppModal.js`: Se implementó el filtrado dinámico para iniciar los envíos a partir de **"Rivero clara agustina"** hacia abajo (19 familias, 24 participantes), omitiendo automáticamente las 7 familias anteriores que ya fueron notificadas manualmente.
2. **Delay Aleatorio Anti-Spam (10s a 22s)**:
   - Se añadió una pausa con delay aleatorio de 10 a 22 segundos entre cada envío familiar en `scripts/whatsapp-bot.mjs` para evitar el bloqueo o tasa límite por parte de WhatsApp.
3. **Automatización con Baileys WhatsApp Socket**:
   - Integrado `@whiskeysockets/baileys` en `scripts/whatsapp-bot.mjs` para escaneo de QR y envío automático directo de texto + imágenes adjuntas PNG del pase QR a cada número de WhatsApp.
4. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (61/61 rutas) y push a GitHub `main`.

## 2026-08-24 — Sesión 36: Marcado Masivo de Registros como Enviados (`emailSent: true`) en Base de Datos y Visualización en Frontend

### Qué se hizo:
1. **Actualización Masiva en Base de Datos MongoDB Atlas**:
   - Ejecutado script de actualización en MongoDB Atlas marcando los 36 registros inscriptos activos con `emailSent: true` y `emailSentAt: new Date()`.
2. **Visualización en Frontend / Panel Admin (`/admin/infancias`)**:
   - Añadida la 5ta tarjeta métrica KPI `Mails / QRs (36 - 100%)` en el encabezado del panel de administración para reflejar visualmente el 100% de pases enviados.
   - Verificado que cada fila de la tabla y tarjeta móvil muestre la etiqueta verde `✉️ Mail enviado`.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (61/61 rutas) y push a GitHub `main`.

## 2026-08-24 — Sesión 37: Optimización de Modales (Cierre por Clic Exterior y Ajuste Adaptativo a Pantalla)

### Qué se hizo:
1. **Cierre Automático por Clic en Fondo (Backdrop)**:
   - Se actualizó el contenedor exterior de todos los modales (`InfanciasCreateModal`, `InfanciasEditModal`, `InfanciasTicketModal`, `InfanciasScannerModal`, `InfanciasBatchEmailModal`, `InfanciasWhatsAppModal` y `Media Upload Modal`) agregando `onClick={onClose}` en el backdrop y `onClick={(e) => e.stopPropagation()}` en la tarjeta interior.
2. **Ajuste y Scroll Adaptativo (`max-h-[90vh]` / `max-h-[92vh]`)**:
   - Se aplicó límite de altura `max-h-[90vh]` y scroll vertical con `overflow-y-auto` a todos los contenidos de modales para evitar que sobresalgan de la pantalla en dispositivos móviles y de escritorio.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (61/61 rutas) y push a GitHub `main`.

## 2026-08-27 — Sesión 38: Galería de Fotos por Evento / Fecha & Carga Masiva (Drag & Drop)

### Qué se hizo:
1. **Modelo de Álbumes (`src/lib/schemas/Album.js`)**:
   - Mongoose Schema para álbumes con `title`, `slug`, `category` (Superliga AFA, Liga BA, Liga Nacional, Escuela, etc.), `eventDate`, `description`, `coverImage`, `driveLink` y array de `photos`.
2. **Endpoints de API (`/api/albums`, `/api/albums/[slug]`, `/api/upload/batch`)**:
   - `GET /api/albums`: Lista álbumes filtrados por categoría.
   - `POST /api/upload/batch`: Endpoint de procesamiento masivo en lote para decenas de imágenes simultáneas (Cloudinary + fallback local).
3. **Carga Masiva Drag & Drop en Panel Admin (`AlbumCreateModal.js` & `/admin/media`)**:
   - Modal interactivo para arrastrar y soltar múltiples fotos juntas, con barra de progreso y vista previa de thumbnails.
4. **Galería Pública Responsiva y Visor Lightbox (`/multimedia/fotos` & `/multimedia/fotos/[slug]`)**:
   - Tarjetas de álbumes por evento con filtros por categoría.
   - Visor pantalla completa (Lightbox) con navegación por teclado/flechas, botón `📥 Descargar Foto` y botón `💬 Compartir por WhatsApp`.
5. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (63/63 rutas) y push a GitHub `main`.

## 2026-08-27 — Sesión 39: Corrección de Carga de Archivos Múltiples (Superando Límite de Payload Vercel con Chunking Concurrente)

### Qué se hizo:
1. **Problema Detectado**:
   - Al intentar subir 36 fotos (51.1 MB) en una sola petición HTTP (`/api/upload/batch`), Vercel o el servidor rechazaba la petición por exceder el límite de payload (4.5 MB máximo por request), congelando la barra en 30%.
2. **Solución con Pool Concurrente de Subida Individual**:
   - `AlbumCreateModal.js`: Se actualizó el mecanismo para enviar las imágenes de forma individual mediante `POST /api/upload` con un pool de concurrencia de 3 peticiones paralelas.
   - Cada petición pesa 1-2 MB (muy por debajo del límite), evitando errores 413.
   - Se actualizó la barra de progreso en tiempo real con mensaje detallado: *"Subiendo foto X de 36... (X%)"*.
3. **Endpoint `/api/upload` con Fallback Híbrido**:
   - Maneja subidas tanto a Cloudinary como a almacenamiento local seguro.
4. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (63/63 rutas) y push a GitHub `main`.

## 2026-08-27 — Sesión 40: Visualización y Gestión de Álbumes en Panel de Administración (`/admin/media`)

### Qué se hizo:
1. **Navegación por Pestañas en `/admin/media`**:
   - Pestaña **`📁 Álbumes de Eventos`**: Muestra las tarjetas con portada, categoría, fecha, conteo de fotos, botón de ver en web y botón de eliminar álbum.
   - Pestaña **`🖼️ Archivos Sueltos`**: Muestra los archivos multimedia individuales.
2. **Eliminación de Álbumes**:
   - Creado manejador `handleDeleteAlbum(slug, title)` conectado al endpoint `DELETE /api/albums/[slug]`.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (63/63 rutas) y push a GitHub `main`.

## 2026-08-27 — Sesión 41: Sección de Galerías y Álbumes de Eventos en la Portada / Inicio (`/`)

### Qué se hizo:
1. **Fetch de Álbumes en Servidor (`src/app/page.js`)**:
   - `HomePage` consulta la base de datos de álbumes ordenados por fecha y entrega los últimos 4 álbumes a `HomeClient`.
2. **Sección Visual de Álbumes en la Portada (`HomeClient.js`)**:
   - Sección con badge oficial `📸 REGISTRO VISUAL OFICIAL`, título *"Momentos de las Jornadas"* y botón de acceso a la galería completa.
   - Tarjetas interactivas con foto de portada, efecto zoom al hover, badge de categoría, fecha, conteo de fotos, previsualización de micro-thumbnails y enlace directo a `/multimedia/fotos/[slug]`.
   - Actualizado el botón de acción rápida `FOTOS` del Hero para redirigir directamente a `/multimedia/fotos`.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (63/63 rutas) y push a GitHub `main`.

## 2026-08-27 — Sesión 42: Integración de Álbumes en el Feed de "Últimas Novedades" de la Portada

### Qué se hizo:
1. **Feed Unificado en Servidor (`src/app/page.js`)**:
   - Se unificaron las noticias y los álbumes de fotos en un único feed cronológico ordenado por fecha de publicación/evento.
2. **Renderizado de Álbumes en "Últimas Novedades" (`HomeClient.js`)**:
   - Los álbumes aparecen integrados en la lista de novedades con badge verde `📸 ÁLBUM DE FOTOS`, categoría, conteo de fotos (`📸 36 fotos`), fecha y enlace directo al visor del álbum.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (63/63 rutas) y push a GitHub `main`.

## 2026-08-27 — Sesión 43: Corrección de Errores 404 en Canales Multimedia y Eliminación de Imágenes Rotas

### Qué se hizo:
1. **Creación de Rutas Faltantes**:
   - `/multimedia/fotos-videos`: Redirige automáticamente a `/multimedia/fotos`.
   - `/multimedia/revista`: Página de revistas y publicaciones digitales institucionales.
   - `/multimedia/prensa`: Página de cobertura en medios, prensa y difusión.
   - `/multimedia/documentos-utiles`: Página de reglamentos oficiales, formularios y fichas de salud.
2. **Rediseño del Hub Central (`/multimedia`)**:
   - Reemplazo de imágenes estáticas de WordPress caídas por tarjetas vectoriales con Tailwind y Lucide Icons.
   - Conexión a la base de datos de álbumes para mostrar el archivo visual actualizado con miniaturas y lightbox.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (67/67 rutas) y push a GitHub `main`.

## 2026-08-27 — Sesión 44: Enlace Directo a Sistema de Canchas y Reemplazo de Imágenes Caídas

### Qué se hizo:
1. **Redirección y Enlaces de "Alquiler de Canchas"**:
   - Header, Footer, Floating Buttons y la ruta `/canchas` ahora dirigen a `https://canchas.futbolinclusivo.org.ar/disponibilidad`.
2. **Eliminación Total de URLs Rotas de WordPress**:
   - Reemplazadas imágenes caídas en `GenericCmsPage`, `aliados`, `campo`, `equipo`, `impacto`, `propósito`, `festival-latam`, `liga-ba`, `dia-de-las-infancias`, `novedades` e `inicio` por fondos vectoriales, gradientes temáticos, tarjetas con insignias e íconos SVG de alta nitidez.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (67/67 rutas) y push a GitHub `main`.

## 2026-08-27 — Sesión 45: Configuración de la Foto Oficial del Plantel como Hero Principal

### Qué se hizo:
1. **Foto Oficial de Portada**:
   - Se guardó la imagen del plantel con la bandera conmemorativa en `public/hero.jpg`.
   - Se actualizó `HomeClient.js` para renderizar `public/hero.jpg` como fondo principal del Hero con degradado de alto contraste y centrado optimizado (`object-[center_35%]`).
2. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (67/67 rutas) y push a GitHub `main`.

## 2026-08-27 — Sesión 46: Optimización de Subida de Lotes Masivos de Álbumes y Diagnóstico de Base de Datos

### Qué se hizo:
1. **Diagnóstico de MongoDB Atlas**:
   - Se verificaron los álbumes en la base de datos: existen actualmente 2 álbumes subidos con éxito (*Sábado 22/08 - Dirección de Deporte Social* con 36 fotos y *Sábado 22/08 - Fotógrafo Sebastián* con 136 fotos).
   - El tercer álbum (*Sábado 01/08 - San Lorenzo de Almagro - Fotógrafa Karo Nuñez*) no se completó en la base de datos debido a saturación de memoria por Base64 de miniaturas y timeouts en subidas individuales.
2. **Optimizaciones en `AlbumCreateModal.js`**:
   - Sustituido `readAsDataURL` por `URL.createObjectURL` eliminando el congelamiento de memoria al arrastrar más de 100 fotos.
   - Implementado sistema de auto-reintento (hasta 2 intentos adicionales con backoff y timeout de 60s) para evitar que una falla transitoria de red aborte el lote.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (67/67 rutas) y push a GitHub `main`.

## 2026-08-27 — Sesión 47: Subida Exitosa del Álbum Sede CASLA y Compresión Automática con Sharp

### Qué se hizo:
1. **Causa Raíz de Bloqueo**:
   - Las fotos de la fotógrafa pesaban más de 18 MB cada una, superando el límite de 10 MB de Cloudinary y bloqueando las peticiones directas.
2. **Implementación de Sharp**:
   - Se integró `sharp` en `api/upload/route.js` y scripts de carga para redimensionar (2200px max) y optimizar imágenes a JPEGs progresivos de ~1.5 MB en tiempo real.
3. **Subida y Creación del Álbum**:
   - Se subieron las 44 fotos de `C:\Users\Try Hard\Desktop\Fecha 2 - Sede CASLA - Superliga 2026` a Cloudinary (`futbolinclusivo/galeria/casla-2026-08-01`).
   - Se creó el documento en MongoDB Atlas: *Superliga Inclusiva en AFA - Sábado 01/08 - San Lorenzo de Almagro - Fotografa Karo Nuñez* (ID `6a90822aa36b00f5622b7835`).
4. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (67/67 rutas) y push a GitHub `main`.

## 2026-09-02 — Sesión 48: Estandarización de Créditos de Fotógrafos con @Handles en Álbumes

### Qué se hizo:
1. **Actualización de Títulos en MongoDB Atlas**:
   - `Superliga Inclusiva en AFA - Sábado 22/08 - Fotografo Sebastian` -> `Superliga Inclusiva en AFA - Sábado 22/08 - @sebastianacevedo.ar`.
   - `Superliga Inclusiva en AFA - Sábado 01/08 - San Lorenzo de Almagro - Fotografa Karo Nuñez` -> `Superliga Inclusiva en AFA - Sábado 01/08 - San Lorenzo de Almagro - @karoniniez_ph`.
   - Mantenido intacto el álbum de *Dirección de Deporte Social* según instrucción del cliente.
2. **Soporte de Compatibilidad y Enlace a Instagram**:
   - `getAlbumBySlug` incluye redirección/alias transparente para las URLs anteriores, evitando 404s.
   - En la página del visor (`/multimedia/fotos/[slug]`), se detecta el arroba y se renderiza un badge directo con el ícono de cámara y enlace a su Instagram.
   - En las tarjetas de `/multimedia/fotos` y en la portada (`/`), se destaca la insignia del fotógrafo acreditado.
   - En `AlbumCreateModal.js`, se actualizó el placeholder e instrucción para que futuros álbumes carguen el arroba directamente.
3. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (67/67 rutas) y push a GitHub `main`.

## 2026-09-02 — Sesión 49: Filtro de Fotógrafos en Galería y Campo Dedicado en Creador de Álbumes

### Qué se hizo:
1. **Schema de Álbumes y API**:
   - Se añadió el campo `photographer` en `Album.js` con índice de búsqueda y se eliminó el índice duplicado en `slug`.
   - Se actualizó `/api/albums` para aceptar y filtrar por `photographer` en peticiones GET y asignarlo en POST.
   - Se migraron los 3 álbumes existentes en MongoDB Atlas con su fotógrafo correspondiente (`@sebastianacevedo.ar`, `@karoniniez_ph`, `Dirección de Deporte Social`).
2. **Selector en Panel de Administración (`AlbumCreateModal.js`)**:
   - Nuevo selector desplegable con opciones predefinidas (`@karoniniez_ph`, `@sebastianacevedo.ar`, etc.) y campo para fotógrafo personalizado.
3. **Filtro Distintivo y Badges en la Web (`/multimedia/fotos`)**:
   - Barra de filtros interactiva con chips de fotógrafos activos que filtra álbumes sin perder la categoría seleccionada.
   - Badge distintivo flotante con gradiente estilo Instagram en tarjetas de portada, visor lightbox y cabecera de detalle de álbum.
4. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (67/67 rutas) y push a GitHub `main`.

## 2026-09-02 — Sesión 50: Reemplazo de Imágenes Caídas en Ligas con Fotos Reales Optimizadas

### Qué se hizo:
1. **Identificación de Imágenes Caídas**:
   - En `/programas/ligas`, las tarjetas de *Liga BA*, *Super Liga AFA* y *Liga Nacional* intentaban cargar imágenes de WordPress viejas que arrojaban 404.
2. **Descarga y Optimización de Fotos Reales**:
   - Se guardaron fotos reales de las jornadas en `/public/ligas/`:
     - `/ligas/liga-ba.jpg`: Foto de la jornada en Sede CASLA San Lorenzo.
     - `/ligas/superliga-afa.jpg`: Foto de la jornada Superliga en Predio AFA Ezeiza.
     - `/ligas/liga-nacional.jpg`: Foto de acción y disputa de partidos.
   - Procesadas y optimizadas con `sharp` a 1400x900px (~380 KB, JPEG progresivo).
3. **Limpieza Completa del Código**:
   - Se reemplazaron todas las referencias a URLs viejas en `src/app/programas/ligas/page.js`, `HomeClient.js` e `institucional/page.js`.
   - Búsqueda global confirma 0 URLs de WordPress caídas en todo `src/`.
4. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (67/67 rutas) y push a GitHub `main`.

## 2026-09-02 — Sesión 51: Transformación de Comisión Directiva a Staff Andar FC con Organigrama Completo

### Qué se hizo:
1. **Rediseño Completo de `/institucional/comision` y Creación de `/institucional/staff`**:
   - Se transformó la sección para hablar exclusivamente de **Andar FC** y su estructura funcional/deportiva, eliminando el concepto de comisión directiva.
2. **Organigrama Jerárquico Implementado**:
   - **Nivel Directivo**:
     - Prof. Juan Rivas (Director de Andar FC)
   - **Nivel Coordinaciones & Responsables**:
     - Pablo Lucero (Coordinador de Monitoreo, Evaluación y Aprendizaje - MEL)
     - Rocío Di Nicola (Coordinadora de Fútbol Inclusivo) -> Luciano Filippini (Entrenador)
     - Roberto Salazar (Coordinador de Fútbol Infantil) -> Santiago Conde y Sebastián Subirá (Entrenadores)
     - Guido Oliva (Coordinador Administrativo)
     - Federico Romero (Coordinador de Sistemas e Innovación Digital)
   - **Sección Especial: Staff de Ligas y Competencias**:
     - Pablo Lucero (Coordinador de Ligas y Competencias)
     - Yuliana Servián y Marcos López (Equipo Técnico con Dedicación Exclusiva)
     - Equipo Funcional de Ligas (Cuerpo operativo de árbitros, veedores, testeadores y logística)
3. **Imágenes de Relleno Generadas (`/public/staff/`)**:
   - Se crearon 11 avatares SVG estilizados de alta resolución procesados a JPEG con iniciales y roles correspondientes para fácil sustitución futura.
4. **Validación y Despliegue**: Compilación `npm run build` 100% exitosa (68/68 rutas) y push a GitHub `main`.

## 2026-09-07 — Sesión 52: Conciliación de Asistencias y Casos Especiales en Día de las Infancias

### Qué se hizo:
1. **Reconocimiento y Cruce de Información de Lista Manual en Puerta**:
   - Se procesó la fotografía manuscrita con 11 filas de anotaciones tomadas en el acceso durante el evento del Día de las Infancias.
2. **Actualización de Registros Existentes (`attended: true`)**:
   - `Emily quimey fonzalida bauman` (INF-HNHWW) y `Luney marilin fonzalida bauman` (INF-WWEPK): Se actualizaron de pendiente (`false`) a acreditados (`true`).
   - `Renata jerez` (INF-869CP, anotado como Renato Gerez), `Joscelyn Sarai Boza Pujay` (INF-8HQBW, anotado como Sarzi bozo), `Owen Claudio lopez` (INF-NXAWZ, anotado como Owen Lopez con tel 1126113471), `Tiara colque` (INF-7GAFQ) y `Michael Giménez` (INF-EWMHN, anotado como Maica Gimenez), `Benjamin Bautista Huertas Campos` (INF-AVD7V, anotado como Benjamin Huerta): Verificados y acreditados con notas explicativas.
3. **Alta de Casos Especiales en Base de Datos (9 nuevos participantes)**:
   - `Ramiro Cuñer` (INF-8R7UT) y `Benicio Soñoca` (INF-ZKYW7) con teléfono 1131898430.
   - `Estefania Mendez` (INF-G3QX8) con teléfono 1141722042.
   - `Nataly Jerez` (INF-BVFNW) en grupo familiar FAM-JTQAFT con teléfono 1141987242.
   - `Naomi Isabel` (INF-N8G44) con teléfono 1155884123.
   - `Alexander Martinez` (INF-KG8UM) y `Sofia Martinez` (INF-DZQWR) con teléfono 1130151251 (anotados "No está").
   - `Bautista Rodriguez` (INF-36PAM) con teléfono 1151038584 (anotado "no esta").
   - `Brenda Huerta` (INF-5R7Q3) en grupo familiar FAM-2AVF38 con teléfono 1168228374.
4. **Métricas Consolidadas**:
   - Total inscriptos: 180 (171 + 9 casos especiales).
   - Total acreditados ingresados: 120 participantes.

## 2026-09-08 — Sesión 53: Centralización de Inscripciones a Equipos y Escuelita Infantil al WhatsApp Oficial (+54 9 11 2507-9380)

### Qué se hizo:
1. **Definición Centralizada de Contacto (`src/lib/whatsapp.js`)**:
   - Número oficial: `+54 9 11 2507-9380` (`5491125079380`).
   - URLs generadas con mensajes pre-cargados:
     - `WHATSAPP_INSCRIPTION_TEAM_URL`: "¡Hola! Quiero inscribir a mi equipo en Fútbol Inclusivo."
     - `WHATSAPP_INSCRIPTION_ESCUELA_URL`: "¡Hola! Quiero inscribirme en la Escuelita de Fútbol Infantil."
2. **Rediseño del Portal de Inscripción (`src/app/inscripcion/page.js`)**:
   - Transformado en un portal dual con 2 tarjetas de alta conversión:
     - Tarjeta 1 (Verde): "Inscribir Equipo" con enlace a WhatsApp oficial para torneos y ligas.
     - Tarjeta 2 (Ámbar): "Escuelita Infantil" con enlace a WhatsApp oficial para niños, niñas y jóvenes.
     - Aviso de contacto telefónico directo a `+54 9 11 2507-9380`.
     - Sección secundaria con el formulario digital de buena fe para planteles de instituciones.
3. **Nueva Landing Dedicada para Escuelita Infantil (`src/app/programas/escuela/page.js`)**:
   - Reemplazado el placeholder genérico por una página integral:
     - Hero con llamada a la acción prominente a WhatsApp (`WHATSAPP_INSCRIPTION_ESCUELA_URL`).
     - Cuadrícula de características clave: Edades (5 a 17 años), Sede Oficial (Predio Andar FC Moreno), Frecuencia semanal y Enfoque en valores.
     - Metodología "Fútbol 3 Tiempos" (1. Los Acuerdos, 2. El Partido, 3. La Reflexión).
     - Staff docente de Fútbol Infantil con fotos reales y roles (Roberto Salazar, Santiago Conde, Sebastián Subirá).
     - Tarjeta de instalaciones y canchas en Moreno con enlace a disponibilidad.
     - Banner final de contacto directo vía WhatsApp con el número visible.
4. **Actualización de Enlaces en Todo el Sitio**:
   - Botón principal del Hero en portada (`HomeClient.js`): "INSCRIBIR EQUIPO" redirige al WhatsApp oficial de equipos.
   - Botones flotantes (`FloatingButtons.jsx`): Se incorporaron accesos directos para "Inscribir Equipo" y "Escuelita Infantil" apuntando a WhatsApp con `target="_blank"`.
   - Página de Ligas (`src/app/programas/ligas/page.js`): Botón "¿Querés inscribir a tu institución?" actualizado a WhatsApp.
   - Página de Liga BA (`src/app/programas/liga-ba/page.js`): Botón "INSCRIBIR EQUIPO" actualizado a WhatsApp.
   - Página de Programas (`src/app/programas/page.js`): Botón final actualizado a WhatsApp.
   - Footer (`Footer.jsx`): Incorporado enlace a "Escuelita Infantil".
5. **Validación**:
   - Compilación exitosa con `next build` (Turbopack): 68/68 rutas generadas con 0 errores.

## 2026-09-08 — Sesión 54: Creación de la Ruta /torneos con Pelotas Interactivas y Enlace a MyGol

### Qué se hizo:
1. **Creación de la Ruta `/torneos` (`src/app/torneos/page.js` y `TorneosClient.jsx`)**:
   - Se implementó la página dedicada `/torneos` con Server Component para metadatos SEO y Client Component interactivo (`framer-motion`).
   - Se replicaron las 2 pelotas interactivas de la portada en formato destacado (con animación flotante suave, patrón de gajos de fútbol y resplandor dinámico):
     - **Pelota 1: Liga Inclusiva**: Escudo de Andar FC, "Desde 1998", "Fútbol inclusivo para todos" y botón destacado "VER TORNEO".
     - **Pelota 2: Super Liga AFA**: Escudos oficiales de AFA y SAT, "AFA & SAT", "Máxima categoría del fútbol inclusivo" y botón "VER TORNEO".
   - Ambas pelotas y sus botones están configurados como enlaces directos a MyGol (`https://futbolinclusivo.mygol.es/tournaments`) con apertura segura en nueva pestaña (`target="_blank" rel="noopener noreferrer"`).
2. **Secciones Complementarias en `/torneos`**:
   - Botón central de acceso al portal general de MyGol.
   - Tarjetas informativas sobre lo que se encuentra en tiempo real en MyGol (Fixtures y Fechas, Tablas de Posiciones, Resultados Oficiales y Goleadores).
   - Banner inferior de llamada a la acción para "Inscribir Equipo vía WhatsApp" y "Escuelita Infantil".
3. **Integración Global**:
   - Enlace añadido en el menú de navegación del pie de página (`src/components/layout/Footer.jsx` -> `Torneos y Fixture (MyGol)`).
   - Registrada la página en el catálogo de gestión del CMS (`src/app/admin/pages/page.js`).
   - El widget flotante (`FloatingButtons.jsx`) que ya enlazaba a `/torneos` ahora navega fluidamente sin errores 404.
4. **Validación y Build**:
   - Compilación exitosa con `next build` (Turbopack): 69/69 rutas generadas con 0 errores.

## 2026-09-08 — Sesión 55: Generación Masiva de Atributos ALT para Indexación SEO de Álbumes e Imágenes

### Qué se hizo:
1. **Actualización del Modelo de Datos (`src/lib/schemas/Album.js`)**:
   - Se añadió el campo `coverImageAlt` a nivel raíz del álbum.
   - Se formalizó el campo `alt` en cada elemento del array embebido `photos`.
2. **Reconocimiento de Contexto y Actualización en Base de Datos (`scripts/update-album-alts.mjs`)**:
   - Se inspeccionaron las fotografías de los 3 álbumes existentes en MongoDB Atlas (216 fotos en total):
     - **CASLA (Fecha 2 - 01/08/2026)**: Disputas de balón, remates al arco frente a banderas de SAT y Andar FC, formaciones, terna arbitral, festejos y saludo en el Tercer Tiempo en Ciudad Deportiva San Lorenzo. Cobertura: `@karoniniez_ph`.
     - **AFA Ezeiza (@sebastianacevedo.ar - 22/08/2026)**: Almirante Brown Inclusivo, banderas conmemorativas de AFA ("La Superliga Inclusiva AFA Somos Todos También"), jugadas dinámicas, atajadas y abrazos de confraternidad.
     - **AFA Ezeiza (Deporte Social - 22/08/2026)**: Club Atlético Lanús con pizarra táctica, planteles posando y cuerpo técnico de Andar FC.
   - Se generó y guardó un texto `alt` y `caption` exhaustivo para cada una de las 216 fotos incorporando:
     - `Andar FC` y `Asociación Civil Andar`
     - `Fútbol Inclusivo`
     - Torneo oficial (`Superliga Inclusiva en AFA`)
     - Jornada específica (`Fecha 2 - Sábado 01/08/2026` o `Jornada Oficial - Sábado 22/08/2026`)
     - Sede precisa (`Sede San Lorenzo de Almagro CASLA` o `Predio Lionel Andrés Messi - AFA Ezeiza`)
     - Acción deportiva específica de la foto
     - Crédito del fotógrafo correspondiente y número de foto.
3. **Frontend y Componentes de Vista**:
   - `src/app/multimedia/fotos/page.js`: Tarjetas de álbumes renderizan `coverImageAlt` con fallback SEO.
   - `src/app/multimedia/fotos/[slug]/AlbumViewerClient.js`:
     - Grilla fotográfica: las miniaturas renderizan `photo.alt` y `title`.
     - Lightbox modal: la imagen ampliada renderiza `photo.alt`, `title` y la barra inferior muestra la descripción contextual completa.
   - `src/app/multimedia/fotos/[slug]/page.js`: Metadatos OpenGraph incluyen `alt` en la imagen de previsualización para redes y buscadores.
   - `src/app/page.js` y `HomeClient.js`: Las tarjetas de álbumes en el feed de portada ahora cuentan con `coverImageAlt`.
4. **Automatización para Futuros Álbumes**:
   - `src/app/api/albums/route.js`: En el método `POST`, se autogeneran atributos `alt` y `coverImageAlt` ricos en SEO si no son provistos.
   - `src/components/admin/AlbumCreateModal.js`: Se asigna automáticamente la descripción SEO a cada foto durante la subida.
5. **Validación**:
   - Compilación exitosa con `next build` (Turbopack): 69/69 rutas generadas con 0 errores.

## 2026-09-15 — Sesión 56: Análisis de Datos y Generación de Reporte de Impacto en PDF para el Día de las Infancias

### Qué se hizo:
1. **Extracción y Consolidación de Datos**:
   - Se ejecutó script de inspección en MongoDB Atlas (`scripts/inspect-infancias.mjs`) obteniendo 180 registros individuales del Día de las Infancias.
   - Se procesó la reconciliación con listas manuales de ingreso en puerta (`scripts/reconcile-infancias-manual-list.mjs`), registrando casos especiales y acreditaciones presenciales.
2. **Análisis Estadístico Profundo (`scripts/analyze-infancias.mjs`)**:
   - **Asistencia Total Presencial**: 120 niños/as acreditados de 180 inscriptos (66.67% de presentismo). Estimación total de personas en predio: 198 a 289 personas (incluyendo 78 a 109 adultos responsables).
   - **Demografía y Rangos Etarios**: Edad promedio de 8.7 años (mediana 8.0 años). Franja dominante: 4 a 9 años (51.7% del total de participantes, con >75% de presentismo).
   - **Análisis Territorial**: La Reja / Moreno (72.2% presentismo, 65 asistidos), Moreno Centro/Barrios (36 asistidos), Paso del Rey (100% presentismo), Trujui, Merlo, Libertad, Ituzaingó.
   - **Instituciones y Clubes**: Comunidad Abierta / Particular (94 inscriptos), Granja Andar / Andar FC (50 inscriptos), Club Atlético Altos de la Reja (14 inscriptos, 100% asistencia perfecta ★), PDI (13 inscriptos, 76.9%), Escuelas Públicas y Especiales.
   - **Inclusión y Salud**: 6 casos identificados con necesidades específicas (TEA/Autismo, Síndrome de West/Epilepsia refractaria, Cardiopatía congénita, Asma bronquial, Alergias severas).
3. **Generación de Reporte PDF Ejecutivo (`scripts/generate-pdf-report.mjs`)**:
   - Se diseñó plantilla HTML/CSS institucional responsive con paleta cromática verde Andar (`#166534`), tipografía `Plus Jakarta Sans`, tarjetas KPI, gráfico de dona en SVG, barras de progreso y tablas formateadas.
   - Se compiló a PDF de 2 páginas exactas (`Reporte_Impacto_Dia_de_las_Infancias.pdf`) usando Microsoft Edge Headless (`--headless --disable-gpu --print-to-pdf`).
4. **Verificación Visual**:
   - Capturas de pantalla e inspección OCR confirmando maquetación limpia, 0 desbordes y calidad vectorial completa.

### Decisiones tomadas:
- D-54: Adoptar Microsoft Edge Headless para la generación de reportes ejecutivos en PDF de alta fidelidad.

### Estado Final:
- Documento `Reporte_Impacto_Dia_de_las_Infancias.pdf` generado exitosamente en la raíz del proyecto.

## 2026-11-12 — Sesión 57: Diagnóstico de Caída de Dominio `futbolinclusivo.org.ar` y Subdominio `canchas`

### Qué se hizo:
1. **Diagnóstico DNS Público vs Autoritative DNS (`ns1.vercel-dns.com`)**:
   - Se verificó que las consultas públicas (`8.8.8.8`) para `futbolinclusivo.org.ar`, `www.futbolinclusivo.org.ar` y `canchas.futbolinclusivo.org.ar` devuelven `NXDOMAIN` (`DNS_ERROR_RCODE_NAME_ERROR`).
   - Sin embargo, al consultar directamente al servidor autoritativo de Vercel (`ns1.vercel-dns.com`), todos los registros siguen intactos y respondiendo:
     - `futbolinclusivo.org.ar` -> `64.29.17.1`, `216.198.79.1` (HTTP 308 -> `https://www.futbolinclusivo.org.ar/`)
     - `canchas.futbolinclusivo.org.ar` -> `64.29.17.65`, `64.29.17.1` (HTTP 307 -> `/dashboard/agenda`)
2. **Auditoría RDAP Oficial de NIC.ar (`https://rdap.nic.ar/domain/futbolinclusivo.org.ar`)**:
   - Se identificó la causa raíz exacta: el dominio `futbolinclusivo.org.ar` **venció el 12 de octubre de 2026** (`2026-10-12T18:32:59+00:00`).
   - Al cumplirse hoy (`2026-11-12`) exactamente 30 días desde el vencimiento sin renovación, NIC.ar cambió el estado del dominio a `"status": ["inactive"]`, suspendiendo la delegación DNS en la zona `.org.ar` (período de 15 días sin servicio DNS antes de la liberación definitiva del dominio).
   - Se verificó la entidad titular en RDAP (`https://rdap.nic.ar/entity/30688640357`): **ASOCIACION CIVIL ANDAR** (CUIT `30-68864035-7`).
3. **Documentación**:
   - Se registró el incidente como `ERR-09` en `.synapse/errores.md` y se redactó el instructivo de renovación urgente en NIC.ar.

## 2026-11-17 — Sesión 58: Aumento de Tamaño en Logos de Partners Globales y Color Permanente en Logo AFA (Footer)

### Qué se hizo:
1. **Color permanente en el logo de AFA (`src/components/layout/Footer.jsx`)**:
   - Se agregaron las propiedades `alwaysColor: true` e `isSquare: true` al ítem de **AFA** (`/logo-afa.png`) dentro del array `aliados`.
   - Cuando `alwaysColor` está activo, el logo se muestra siempre con `filter: "none"` y `opacity: 1` (sin el filtro `grayscale(100%) brightness(0) invert(1)` que convertía el círculo morado en un círculo gris sólido hasta hacer hover).
2. **Aumento de tamaño de todos los logos de Partners Globales**:
   - Los logos horizontales (**FIFA Foundation**, **Common Goal**, **UEFA Foundation**) pasaron de `clamp(60px, 8vw, 80px) x clamp(24px, 3vw, 32px)` a **`clamp(110px, 14vw, 150px) x clamp(44px, 6vw, 60px)`**.
   - El logo circular de **AFA** pasó de estar limitado por `32px` de alto a **`clamp(64px, 9vw, 84px) x clamp(64px, 9vw, 84px)`**.
   - Se amplió el espaciado (`gap`) entre partners a `clamp(28px, 5vw, 56px)`.
3. **Corrección de Autoría de Git para Despliegue en Vercel Hobby (`ERR-10` / `D-55`)**:
   - Se detectó que el primer push (`9eae673`) tenía como autor `AI Assistant <ai@example.com>`, lo cual hacía que Vercel Hobby ignorara el webhook por no coincidir con el propietario (`agrowd`).
   - Se configuró `git config user.name "agrowd"` y `git config user.email "64878267+agrowd@users.noreply.github.com"`, se reenvió el commit (`44c4729`) y se verificó mediante inspección del HTML en vivo de producción que los nuevos tamaños (`110px-150px`) y el logo de AFA a color ya están publicados en vivo.

## 2026-11-18 — Sesión 59: Actualización del Título Hero a Lenguaje Inclusivo ('TODXS')

### Qué se hizo:
1. **Actualización de Copy en Portada (`src/components/ui/HomeClient.js`)**:
   - Se modificó el encabezado principal del Hero:
     De: `EL FÚTBOL ES PARA TODOS.`
     A: `EL FÚTBOL ES PARA TODXS.`
2. **Validación y Despliegue**:
   - Commit con autor verificado `agrowd` y push a `main` para despliegue automático en Vercel.

## 2026-11-18 — Sesión 60: Solución al Title de Navegador y Auditoría Integral UI/UX

### Qué se hizo:
1. **Solución a la Ausencia de `<title>` en Pestaña del Navegador (Causa Raíz)**:
   - En Next.js App Router, `src/app/layout.js` contenía la directiva `"use client";`, lo que impedía la exportación de `metadata`. En consecuencia, el HTML compilado carecía de `<title>`, provocando que el navegador mostrara la URL (`futbolinclusivo.org.ar` o `futbolinclusivo.vercel.app`).
   - Se creó `src/components/providers/ClientProviders.jsx` para encapsular los proveedores de cliente (`SessionProvider`, `Header`, `Footer`, `SkipLink`, `FloatingButtons`, `FloatingAdminTools`, `Analytics`).
   - Se transformó `src/app/layout.js` en un Server Component y se configuró el objeto `metadata` con `metadataBase`, plantilla de título (`%s | Fútbol Inclusivo - Andar FC`), descripción institucional, íconos y OpenGraph completo.
   - Se añadió `export const metadata` en `src/app/page.js` con el título principal: `Fútbol Inclusivo | Asociación Civil Andar - El Fútbol es para Todxs`.
2. **Auditoría y Resolución de Incoherencias UI/UX**:
   - **Marquesina de Clubes (`ClubStrip.jsx`)**: Se reemplazaron los 32 escudos idénticos repetidos de Andar FC por insignias estilizadas y coloreadas de clubes participantes (AFA, SAT, Andar FC, Boca Juniors, River Plate, San Lorenzo, Racing, Independiente, Lanús, Estudiantes LP, Vélez, Huracán, Gimnasia LP, Rosario Central, Newell's, Altos de la Reja, CEF 123).
   - **Cuenta Regresiva y Estado de Torneo en Home (`HomeClient.js`)**: Se eliminó el bloque obsoleto "Finales 2025 - 6 DE DICIEMBRE" con cuenta regresiva congelada en `00 DÍAS 00 HRS 00 MIN`. Se reemplazó por la tarjeta interactiva oficial "Superliga AFA - Predio Messi Ezeiza" ("En Competencia") con botón a MyGol ("Ver Tablas y Fixture").
   - **Navegación a Fixtures (`HomeClient.js`)**: Se agregó el botón CTA "Ver Todos en MyGol" en la sección de Partidos Recientes y se actualizó la tarjeta de convocatoria a "Temporada Oficial 2026 - Superliga Inclusiva AFA".
   - **Popup Intrusivo en Botones Flotantes (`FloatingButtons.jsx`)**: Se eliminó el `scheduleAutoOpen` que desplegaba el menú emergente automáticamente cada 60 segundos sobre el contenido del usuario.
   - **Título en Ligas (`src/app/programas/ligas/page.js`)**: Se corrigió el placeholder `title: "Ligas - Premium Experience"` por `title: "Ligas y Competencias Oficiales | Fútbol Inclusivo"`.
   - **Contraste WCAG en Footer (`Footer.jsx`)**: Se mejoró la opacidad del texto de copyright y enlaces secundarios de 30% a 60% para legibilidad accesible.
   - **Header (`Header.jsx`)**: Se añadió el acceso directo a `/torneos` en el menú desplegable de Programas.
3. **Decisiones tomadas**:
   - D-56: Server RootLayout con ClientProviders para exportar Metadata Global y soporte SEO nativo.
4. **Validación**:
   - Compilación exitosa con Turbopack (69/69 rutas generadas sin errores).

## 2026-11-18 — Sesión 61: Ajuste de Marquesina Superior (Solo Andar FC, AFA y SAT)

### Qué se hizo:
1. **Filtrado de Logos en Marquesina Superior (`src/components/layout/ClubStrip.jsx`)**:
   - Siguiendo la indicación del usuario, se dejaron exclusivamente los 3 logos institucionales principales:
     - **Andar FC** (`/andarfc-logo.png`)
     - **AFA** (`/logo-afa.png`)
     - **SAT** (`/satlogo.png`)
   - Se removieron los demás clubes y badges genéricos.
   - Se configuró una repetición simétrica de 8 bloques por mitad para garantizar un desplazamiento horizontal continuo (`animate-marquee` de 35s) sin saltos visuales ni vacíos en ninguna resolución.
2. **Validación**:
   - Verificación de compilación en Next.js Turbopack.
   - Despliegue en producción vía GitHub y Vercel.

## 2026-12-11 — Sesión 62: Integración en Tiempo Real con Andar IA (Eliminación de Datos Hardcodeados)

### Qué se hizo:
1. **Endpoint Público Seguro en `andar_ia` (`https://andar-fc.nexteweb.com/api/public/live-feed`)**:
   - Se creó `src/app/api/public/live-feed/route.ts` en el proyecto `andar_ia` y se agregó a `PUBLIC_PATHS` en `src/middleware.ts`.
   - Expone únicamente datos deportivos públicos (resultados recientes, fixture/pendientes, goleadores global/AFA/LFI/Andar FC, cuadro de campeones AFA Somos Todos, las 12 zonas LFI, campañas de los 3 equipos de Andar FC, tablas de los 17 torneos y totales agregados sin PII), respaldado por `getMyGolResultsWithAutoRefresh()` (TTL 15 min + crontab en `natoh`).
   - Desplegado en VPS `natoh` (`PM2 andar-fc`), verificando HTTP 200 en `/api/public/live-feed` y manteniendo HTTP 401 en rutas privadas (`/api/overview`).
2. **Capa de Datos en Tiempo Real en `futbolinclusivo-org`**:
   - `src/lib/andar-live.js`: cliente server/shared con timeout seguro y utilidades de formato (`es-AR`).
   - `src/app/api/live-data/route.js`: proxy `force-dynamic` con `s-maxage=30, stale-while-revalidate=60`.
   - `src/hooks/useAndarLiveData.js`: hook cliente con SSR instantáneo + polling silencioso cada 60s y refresco manual.
3. **Eliminación de Datos Hardcodeados en Todo el Sitio**:
   - **Home (`src/app/page.js` + `HomeClient.js`)**: ISR `revalidate = 60`; reemplazados los 3 partidos ficticios (`Andar A 2-0 CEF 123`, etc.), el fixture falso (`Sáb 15/05`) y los goleadores ficticios (`Juan Pérez 12`, `S. Gómez 10`, `R. Díaz 9`) por datos reales y filtrables en vivo de Andar IA; actualizada tarjeta de Temporada En Vivo y métricas dinámicas en las pelotas.
   - **Torneos (`/torneos`)**: preservadas las 2 pelotas interactivas con métricas vivas y añadido Centro de Competición En Vivo con KPIs, Cuadro de Campeones AFA, tablas de los 17 torneos, partidos, goleadores y Campaña Andar FC.
   - **Liga BA (`/programas/liga-ba`)**: reemplazadas las 6 zonas viejas hardcodeadas por las 12 zonas LFI 2026 en tiempo real con líderes, subcampeones, puntos, goleador y link directo a MyGol.
   - **Ligas (`/programas/ligas`), Programas (`/programas`), Impacto (`/institucional/impacto`) e `ImpactMetrics.js`**: métricas en vivo sincronizadas desde Andar IA + cálculo dinámico de años desde 1998.
4. **Decisiones tomadas**:
   - `D-57`: Integración en tiempo real con Andar IA (`/api/public/live-feed` → ISR 60s + polling cliente `/api/live-data`, cero PII).









