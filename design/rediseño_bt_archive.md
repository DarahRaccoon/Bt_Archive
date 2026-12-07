# Propuesta de Rediseño de Interfaz: BT_Archive

## 🎯 Objetivo General
Transformar la interfaz del repositorio **BT_Archive** en una plataforma web académica de aspecto limpio, moderno e institucional, priorizando el **acceso inmediato a la descarga de recursos (PDFs)** y mejorando la estructuración visual para estudiantes y docentes de Ingeniería en Biotecnología (UPSIN).

---

## 🎨 Sistema de Diseño (Design Tokens)

### 1. Paleta de Colores
- **Brand Primary (Verde Institucional Botánico):** `#1B4D3E` — Usado en encabezados, botones de acción principal y la identidad global.
- **Brand Primary Light:** `#2E6B56` — Usado en estados hover y tarjetas destacadas.
- **Brand Accent (Dorado Muted):** `#C8963E` — Subrayados académicos, etiquetas clave e insignias.
- **Neutral Background (Fondo Limpio):** `#F8FAFC` — Fondo general claro que reduce el cansancio visual.
- **Neutral Surface (Superficie):** `#FFFFFF` — Tarjetas y contenedores estructurados.
- **Neutral Border:** `#E2E8F0` — Bordes finos de separación sin ruido visual.
- **Text Headings:** `#0F172A` — Títulos con alto contraste y legibilidad.
- **Text Body:** `#334155` — Texto de lectura y descripciones.
- **Text Muted:** `#64748B` — Metadatos, cuatrimestre y fechas.

### 2. Tipografía
- **Titulares:** `Montserrat` (Bold / SemiBold) — Limpio, geométrico y moderno.
- **Cuerpo:** `Inter` o `-apple-system` (Regular / Medium) — Legibilidad óptica óptima para descripciones y tablas.

### 3. Componentes Reutilizables
1. **`Navbar` (Sticky 80px):** Logo con isotipo `🧬 BT_Archive`, navegación limpia con indicador de sección activa y toggle de tema en el extremo derecho.
2. **`Hero Simple` (Altura reducida 280-340px):** Fondo sólido o gradiente sutil `#1B4D3E` sin imágenes gigantes pesadas de fondo, enfocando la atención en el título de la página y barra de acceso directo.
3. **`Subject Card` (Acceso Directo a PDF):**
   - Encabezado con Ícono + Nombre de la asignatura + Insignia de Cuatrimestre.
   - Breve descripción del programa.
   - **Botonera Directa (Prioridad UX):**
     - `[ 📥 Descargar Resumen (PDF) ]` (Acción primaria / Botón verde)
     - `[ 📖 Abrir Vista Detallada ]` (Acción secundaria / Botón outline)
4. **`Resource Filter Bar`:** Buscador en tiempo real con chips de selección por Cuatrimestre (1º al 9º) para filtrar asignaturas de forma instantánea.
5. **`Footer`:** Metadatos institucionales (UPSIN), atribución CC BY-SA 4.0 y enlace a repositorio GitHub.

---

## 📐 Estructura de las 4 Vistas del Sitio (`design/`)

### Vista 1: `01_Home_Page` (Index / Landing)
- **Hero:** Título *"Biblioteca Académica de Ingeniería en Biotecnología"* + enlace directo al repositorio Google Drive.
- **Sección de Acceso Rápido:** Tarjetas de las asignaturas con mayor consulta y accesos directos a los manuales generales (Laboratorio, Fermentaciones, Composta).
- **Banner Institucional:** Explicación del proyecto de código abierto y licenciamiento CC BY-SA 4.0.

### Vista 2: `02_Catálogo_Asignaturas` (`/0_html/asignaturas.html`)
- **Barra Superior de Filtros:** Buscador + Filtros por Cuatrimestre `[Todos] [1º] [2º] ... [9º]`.
- **Grid Responsivo:** Tarjetas organizadas por cuatrimestre. Cada tarjeta muestra el ícono, título, estado de disponibilidad de material (Resumen, Diapositivas, Manual) y sus botones de descarga inmediata.

### Vista 3: `03_Detalle_Asignatura` (`/0_html/asignature_page.html`)
- **Header Stick de Asignatura:** Botones de salto rápido `#resumen`, `#diapositivas`, `#manual`, `#videos`.
- **Panel Principal:**
  - Caja destaca con previsualizador / descarga del **Resumen (PDF)** y **Diapositivas (PDF)**.
  - Sección de **Manual Institucional**.
  - Lista de reproducción / player de **Videos explicativos** de YouTube.

### Vista 4: `04_Recursos_y_Manuales` (`/0_html/recursos.html` & `/0_html/extras.html`)
- **Pestañas Laterales / Categóricas:** Manuales de laboratorio, Proyectos estudiantiles y Bibliotecas externas.
- **Diseño Horizontal de Ficha:** Imagen de portada a la izquierda, título, resumen y botón directo de apertura de PDF a la derecha.

---

## 🛠️ Archivo de Configuración e Importación

El plano estructural y especificaciones de esta propuesta han sido creados en `design/rediseño_bt_archive.md`. 
*(Nota: El servidor de FigCraft MCP tiene restringidas las rutas de escritura fuera de `Proyectos/mytweek`, por lo que el blueprint completo en Markdown queda almacenado localmente en `design/` dentro de este repositorio para su consulta y futura migración visual).*
