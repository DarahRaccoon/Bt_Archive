// ============================================================
// CONFIGURACIÓN Y DETECCIÓN DE RUTA BASE
// ============================================================

const BASE_PATH = window.location.pathname.startsWith('/Bt_Archive') ? '/Bt_Archive' : '';

const SECCIONES_CONFIG = {
    resumen: {
        icono: 'fa-file-pdf',
        titulo: 'Resumen de la asignatura',
        descripcion: 'Este resumen cubre todos los temas vistos a través de la materia y busca servir como material de consulta para alumnos y guía para docentes.',
        rutaBase: 'Resumen/0_Main.pdf'
    },
    diapositivas: {
        icono: 'fa-chalkboard-user',
        titulo: 'Diapositivas de la asignatura',
        descripcion: 'Diapositivas que recopilan los temas más relevantes de la asignatura.',
        rutaBase: 'Diapositivas/0_Main.pdf'
    }
};

// ============================================================
// FUNCIONES AUXILIARES
// ============================================================

/**
 * Normaliza cualquier ruta interna para que funcione tanto en GitHub Pages como en local
 */
function resolverRuta(ruta) {
    if (!ruta) return '';
    if (ruta.startsWith('http://') || ruta.startsWith('https://')) return ruta;

    // Limpiar prefijo /Bt_Archive si ya viene incluido en el JSON
    const rutaLimpia = ruta.replace(/^\/?Bt_Archive\/?/, '').replace(/^\//, '');
    return `${BASE_PATH}/${rutaLimpia}`;
}

/**
 * Obtiene el ID de la asignatura desde la URL
 */
function obtenerIdAsignatura() {
    // Opción 1: Desde parámetro URL (?id=...)
    const urlParams = new URLSearchParams(window.location.search);
    const idParam = urlParams.get('id');
    if (idParam) return idParam;

    // Opción 2: Desde la ruta (pathname)
    const pathParts = window.location.pathname.split('/');
    for (let i = pathParts.length - 1; i >= 0; i--) {
        const part = pathParts[i];
        if (part && /^\d+-/.test(part) && part.length > 3) {
            return part;
        }
    }

    // Opción 3: Desde el atributo data del contenedor
    const container = document.getElementById('asignatura-container');
    if (container && container.dataset.asignaturaId) {
        return container.dataset.asignaturaId;
    }

    return null;
}

/**
 * Carga el archivo JSON de asignaturas
 */
async function cargarAsignaturas() {
    try {
        const response = await fetch(`${BASE_PATH}/0_js/asignaturas.json`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        return data.asignaturas;
    } catch (error) {
        console.error('Error cargando asignaturas:', error);
        return null;
    }
}

/**
 * Encuentra una asignatura por su ID o nombre normalizado
 */
function buscarAsignatura(asignaturas, identificador) {
    let encontrada = asignaturas.find(a => a.id === identificador);
    if (encontrada) return encontrada;

    const nombreNormalizado = identificador
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');

    return asignaturas.find(a => {
        const aNormalizado = a.id.toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9-]/g, '');
        return aNormalizado === nombreNormalizado;
    });
}

/**
 * Escapa HTML para prevenir XSS
 */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================
// GENERADORES DE SECCIONES
// ============================================================

/**
 * Genera el HTML para la sección de "Resumen y Diapositivas" (sin tarjetas)
 */
function generarSeccionResumenDiapos(asignatura) {
    const resumenUrl = resolverRuta(asignatura.rutaResumen || `asignaturas/${asignatura.id}/Resumen/0_Main.pdf`);
    const diaposUrl = resolverRuta(asignatura.rutaDiapositivas || `asignaturas/${asignatura.id}/Diapositivas/0_Main.pdf`);

    return `
        <div class="asig-split">
            <div class="asig-split__item">
                <h3 class="asig-split__title">
                    <i class="fas fa-file-pdf" aria-hidden="true"></i> Resumen de la asignatura
                </h3>
                <p class="asig-split__text">
                    Este resumen cubre todos los temas vistos a través de la materia y busca servir como material de consulta para alumnos y guía para docentes.
                </p>
                <div class="asig-split__actions">
                    <a href="${resumenUrl}" class="btn btn--primary btn--small" target="_blank">
                        <i class="fa-solid fa-door-open" aria-hidden="true"></i> Abrir
                    </a>
                    <a href="${resumenUrl}" class="btn btn--secondary btn--small" target="_blank" download>
                        <i class="fas fa-download" aria-hidden="true"></i> Descargar
                    </a>
                </div>
            </div>

            <div class="asig-split__item">
                <h3 class="asig-split__title">
                    <i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i> Diapositivas
                </h3>
                <p class="asig-split__text">
                    Estas recopilan los temas más relevantes de la asignatura de manera más concisa.
                </p>
                <div class="asig-split__actions">
                    <a href="${diaposUrl}" class="btn btn--primary btn--small" target="_blank">
                        <i class="fa-solid fa-door-open" aria-hidden="true"></i> Abrir
                    </a>
                    <a href="${diaposUrl}" class="btn btn--secondary btn--small" target="_blank" download>
                        <i class="fas fa-download" aria-hidden="true"></i> Descargar
                    </a>
                </div>
            </div>
        </div>
    `;
}

/**
 * Genera el HTML compacto para el manual de asignatura
 */
function generarSeccionManual(asignatura) {
    const manualUrl = resolverRuta(asignatura.rutaManual || `manuales/${asignatura.nombre}.pdf`);

    return `
        <div class="asig-manual">
            <div class="asig-manual__body">
                <h2 class="asig-manual__title">
                    <i class="fas fa-book-open" aria-hidden="true"></i> Manual de asignatura
                </h2>
                <p class="asig-manual__text">
                    Documento institucional con las unidades, temas y competencias a desarrollar a lo largo del cuatrimestre.
                </p>
            </div>
            <a href="${manualUrl}" class="btn btn--primary btn--small" target="_blank">
                <i class="fas fa-download" aria-hidden="true"></i> Descargar manual
            </a>
        </div>
    `;
}

/**
 * Genera el HTML para los videos en formato lista de reproducción (sidebar + reproductor)
 */
function generarSeccionVideos(videos) {
    if (!videos || videos.length === 0) {
        return `
            <div class="empty-state">
                <i class="fas fa-info-circle empty-state__icon" aria-hidden="true"></i>
                <p>Próximamente se agregarán videos recomendados para esta asignatura.</p>
            </div>
        `;
    }

    const primerVideo = videos[0];

    const listaItemsHTML = videos.map((video, index) => `
        <div class="video-playlist__item ${index === 0 ? 'video-playlist__item--active' : ''}"
             data-index="${index}"
             role="button"
             tabindex="0">
            <span class="video-playlist__index">${index + 1}.</span>
            <div class="video-playlist__info">
                <span class="video-playlist__item-title">${escapeHtml(video.titulo)}</span>
                ${video.autor ? `<span class="video-playlist__item-author"><i class="fas fa-user-circle"></i> ${escapeHtml(video.autor)}</span>` : ''}
            </div>
        </div>
    `).join('');

    return `
        <div class="video-playlist-layout" id="video-playlist">
            <!-- Lista vertical izquierda -->
            <aside class="video-playlist__sidebar" aria-label="Lista de videos">
                <div class="sidebar__title">
                    <i class="fas fa-list-ol" aria-hidden="true"></i> Lista de videos (${videos.length})
                </div>
                ${listaItemsHTML}
            </aside>

            <!-- Reproductor derecha -->
            <div class="video-playlist__player">
                <div class="video-playlist__embed">
                    <iframe id="playlist-iframe"
                            src="${primerVideo.embedUrl}"
                            title="${escapeHtml(primerVideo.titulo)}"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerpolicy="strict-origin-when-cross-origin"
                            allowfullscreen>
                    </iframe>
                </div>
                <div class="video-playlist__details">
                    <div class="video-playlist__details-header">
                        <div>
                            <h3 id="playlist-title" class="card__title">
                                ${escapeHtml(primerVideo.titulo)}
                            </h3>
                            <p id="playlist-author" class="card__subtitle">
                                ${primerVideo.autor ? `Por: ${escapeHtml(primerVideo.autor)}` : ''}
                            </p>
                        </div>
                        <a id="playlist-yt-link" href="${primerVideo.url}" class="btn btn--primary btn--small" target="_blank" rel="noopener">
                            <i class="fa-brands fa-youtube"></i> Ver en YouTube
                        </a>
                    </div>
                    <p id="playlist-desc" class="card__text">
                        ${escapeHtml(primerVideo.descripcion || '')}
                    </p>
                </div>
            </div>
        </div>
    `;
}

/**
 * Inicializa la interactividad de la lista de reproducción de videos
 */
function inicializarPlaylistVideos(videos) {
    if (!videos || videos.length === 0) return;

    const items = document.querySelectorAll('.video-playlist__item');
    const iframe = document.getElementById('playlist-iframe');
    const titleEl = document.getElementById('playlist-title');
    const authorEl = document.getElementById('playlist-author');
    const descEl = document.getElementById('playlist-desc');
    const linkEl = document.getElementById('playlist-yt-link');

    items.forEach(item => {
        const seleccionarVideo = () => {
            const idx = parseInt(item.dataset.index, 10);
            const video = videos[idx];
            if (!video) return;

            // Actualizar estado activo en la lista
            items.forEach(el => el.classList.remove('video-playlist__item--active'));
            item.classList.add('video-playlist__item--active');

            // Actualizar iframe y textos
            iframe.src = video.embedUrl;
            iframe.title = video.titulo;
            titleEl.textContent = video.titulo;
            authorEl.textContent = video.autor ? `Por: ${video.autor}` : '';
            descEl.textContent = video.descripcion || '';
            linkEl.href = video.url;
        };

        item.addEventListener('click', seleccionarVideo);
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                seleccionarVideo();
            }
        });
    });
}

/**
 * Genera el HTML para recursos extra (sin tarjetas, títulos centrados y subtítulo)
 */
function generarSeccionRecursosExtra(recursos) {
    const tieneEjercicios = recursos?.ejercicios?.length > 0;
    const tieneArticulos = recursos?.articulos?.length > 0;

    if (!tieneEjercicios && !tieneArticulos) {
        return `
            <div class="empty-state">
                <i class="fas fa-info-circle empty-state__icon" aria-hidden="true"></i>
                <p>Próximamente se agregarán recursos extra para esta asignatura.</p>
            </div>
        `;
    }

    const soloUno = tieneEjercicios !== tieneArticulos;
    let html = `<div class="asig-split asig-split--resources ${soloUno ? 'asig-split--single' : ''}">`;

    if (tieneEjercicios) {
        html += `
            <div class="asig-split__item">
                <h3 class="asig-split__title">
                    <i class="fas fa-pencil-alt" aria-hidden="true"></i> Ejercicios y prácticas
                </h3>
                <p class="asig-split__subtitle">
                    Actividades, simuladores y problemas para poner en práctica lo visto en clase.
                </p>
                <ul class="resource-list asig-resource-list">
                    ${recursos.ejercicios.map(ej => `
                        <li>
                            <a href="${ej.url}" target="_blank" rel="noopener">
                                <i class="${ej.icono || 'fa-solid fa-pen'}" aria-hidden="true"></i> ${escapeHtml(ej.nombre)}
                            </a>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    }

    if (tieneArticulos) {
        html += `
            <div class="asig-split__item">
                <h3 class="asig-split__title">
                    <i class="fas fa-scroll" aria-hidden="true"></i> Artículos recomendados
                </h3>
                <p class="asig-split__subtitle">
                    Lecturas y publicaciones complementarias para profundizar en los temas de la materia.
                </p>
                <ul class="resource-list asig-resource-list">
                    ${recursos.articulos.map(art => `
                        <li>
                            <a href="${art.url}" target="_blank" rel="noopener">
                                <i class="${art.icono || 'fa-regular fa-file-lines'}" aria-hidden="true"></i> ${escapeHtml(art.nombre)}
                            </a>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    }

    html += '</div>';
    return html;
}

/**
 * Renderiza la página completa de la asignatura
 */
function renderizarPagina(asignatura) {
    const container = document.getElementById('asignatura-container');
    if (!container) return;

    const nombre = asignatura.nombre;
    const descripcion = asignatura.descripcion || '';
    const portada = resolverRuta(asignatura.portada || `asignaturas/${asignatura.id}/portada.jpg`);
    const videos = asignatura.videos || [];
    const recursosExtra = asignatura.recursosExtra || null;

    container.innerHTML = `
        <!-- Hero -->
        <section id="inicio" class="hero" style="--hero-image: url(${portada});">
            <div class="container hero__container">
                <div class="hero__content">
                    <h1 class="hero__title">${escapeHtml(nombre)}</h1>
                    <p class="hero__subtitle">${escapeHtml(descripcion)}</p>
                </div>
            </div>
        </section>

        <!-- Barra de navegación sticky -->
        <div class="section-gray section-nav-sticky">
            <div class="container">
                <div class="nav-actions">
                    <a href="#resumen_y_diapos" class="btn btn--small btn--outline"><i class="fas fa-book" aria-hidden="true"></i> Resumen y diapositivas</a>
                    <a href="#manual" class="btn btn--small btn--outline"><i class="fas fa-book-open" aria-hidden="true"></i> Manual</a>
                    <a href="#videos" class="btn btn--small btn--outline"><i class="fab fa-youtube" aria-hidden="true"></i> Videos de apoyo</a>
                    <a href="#recursos-extra" class="btn btn--small btn--outline"><i class="fas fa-link" aria-hidden="true"></i> Recursos extra</a>
                </div>
            </div>
        </div>

        <!-- Contenido unificado en un solo fondo, dividido por líneas -->
        <div class="container">
            <div id="resumen_y_diapos" class="asig-block asig-block--flush">
                ${generarSeccionResumenDiapos(asignatura)}
            </div>

            <div id="manual" class="asig-block asig-block--compact">
                ${generarSeccionManual(asignatura)}
            </div>

            <div id="videos" class="asig-block">
                <div class="section-header">
                    <h2 class="section-header__title">
                        <i class="fab fa-youtube" aria-hidden="true"></i>
                        Videos
                    </h2>
                    <p class="section-header__subtitle">Videos recomendados para un mejor entendimiento de algunos conceptos de la materia o para explorar aplicaciones novedosas de los temas estudiados.</p>
                </div>
                ${generarSeccionVideos(videos)}
            </div>

            <div id="recursos-extra" class="asig-block">
                <div class="section-header asig-header--compact">
                    <h2 class="section-header__title">
                        <i class="fas fa-paperclip" aria-hidden="true"></i>
                        Recursos extra
                    </h2>
                    <p class="section-header__subtitle">Material complementario para profundizar.</p>
                </div>
                ${generarSeccionRecursosExtra(recursosExtra)}
            </div>
        </div>
    `;

    inicializarPlaylistVideos(videos);
}

// ============================================================
// INICIALIZACIÓN
// ============================================================

(async function init() {
    try {
        const asignaturaId = obtenerIdAsignatura();
        if (!asignaturaId) {
            document.getElementById('asignatura-container').innerHTML = `
                <div class="empty-state empty-state--error">
                    <i class="fas fa-exclamation-triangle empty-state__icon" aria-hidden="true"></i>
                    <h2>No se pudo identificar la asignatura</h2>
                    <p>Verifica que la URL sea correcta.</p>
                    <p class="empty-state__meta">Ejemplo: <code>/0_html/asignature_page.html?id=4-biologia-molecular</code></p>
                </div>
            `;
            return;
        }

        const asignaturas = await cargarAsignaturas();
        if (!asignaturas) {
            document.getElementById('asignatura-container').innerHTML = `
                <div class="empty-state empty-state--error">
                    <i class="fas fa-exclamation-triangle empty-state__icon" aria-hidden="true"></i>
                    <h2>Error al cargar los datos</h2>
                    <p>Por favor, recarga la página o contacta al administrador.</p>
                </div>
            `;
            return;
        }

        const asignatura = buscarAsignatura(asignaturas, asignaturaId);
        if (!asignatura) {
            document.getElementById('asignatura-container').innerHTML = `
                <div class="empty-state empty-state--error">
                    <i class="fas fa-exclamation-triangle empty-state__icon" aria-hidden="true"></i>
                    <h2>Asignatura no encontrada</h2>
                    <p>La asignatura "${escapeHtml(asignaturaId)}" no existe en el repositorio.</p>
                    <a href="${BASE_PATH}/0_html/asignaturas.html" class="btn btn--primary empty-state__action">
                        <i class="fas fa-arrow-left" aria-hidden="true"></i> Volver al listado
                    </a>
                </div>
            `;
            return;
        }

        renderizarPagina(asignatura);
        document.title = `${asignatura.nombre} - BT_Archive`;

    } catch (error) {
        console.error('Error en la inicialización:', error);
        const container = document.getElementById('asignatura-container');
        if (container) {
            container.innerHTML = `
                <div class="empty-state empty-state--error">
                    <i class="fas fa-exclamation-triangle empty-state__icon" aria-hidden="true"></i>
                    <h2>Error inesperado</h2>
                    <p>${escapeHtml(error.message)}</p>
                </div>
            `;
        }
    }
})();
