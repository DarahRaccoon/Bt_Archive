// ============================================================
// CARGADOR UNIFICADO DE HEADER, FOOTER Y TEMA (SIN FOUC)
// ============================================================

(function () {
    const BASE = window.location.pathname.startsWith('/Bt_Archive') ? '/Bt_Archive' : '';

    // 1. Aplicar tema oscuro INMEDIATAMENTE antes de pintar el DOM
    const savedTheme = localStorage.getItem('bt_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

    if (initialTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    // 2. Definir Web Component del Header
    class HeaderComponent extends HTMLElement {
        connectedCallback() {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            this.innerHTML = `
                <header class="header">
                    <div class="container header__container">
                        <div class="logo">
                            <a href="${BASE}/index.html" class="nav__link">
                                <h1>🧬 <span class="logo__text">BT_Archive</span></h1>
                            </a>
                        </div>
                        <nav class="nav">
                            <ul class="nav__list">
                                <li><a href="${BASE}/0_html/asignaturas.html" class="nav__link">Asignaturas</a></li>
                                <li><a href="${BASE}/0_html/internos.html" class="nav__link">Internos</a></li>
                                <li><a href="${BASE}/0_html/externos.html" class="nav__link">Externos</a></li>
                                <li><a href="https://drive.google.com/drive/folders/1ylnkT1cZclkQx6U-h9yV3klgNi5hbAGD?usp=sharing" target="_blank" rel="noopener" class="nav__link" aria-label="Google Drive"><i class="fa-brands fa-google-drive"></i></a></li>
                                    <li><span aria-hidden="true">|</span></li>
                                <li><a href="${BASE}/0_html/colaborar.html" class="nav__link"><i class="fas fa-handshake"></i></a></li>
                                <li><a href="${BASE}/0_html/licencia.html" class="nav__link" aria-label="Licencia"><i class="fa-brands fa-creative-commons"></i></a></li>
                                    <li><span aria-hidden="true">|</span></li>
                                <li>
                                    <button class="theme-toggle" id="themeToggle" aria-label="Cambiar tema">
                                        <i class="fas ${isDark ? 'fa-sun' : 'fa-moon'}"></i>
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    </div>
                </header>
            `;

            this.initThemeToggle();
        }

        initThemeToggle() {
            const toggle = this.querySelector('#themeToggle');
            if (!toggle) return;

            const icon = toggle.querySelector('i');
            toggle.addEventListener('click', () => {
                const currentlyDark = document.documentElement.getAttribute('data-theme') === 'dark';
                if (currentlyDark) {
                    document.documentElement.removeAttribute('data-theme');
                    localStorage.setItem('bt_theme', 'light');
                    icon.className = 'fas fa-moon';
                } else {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    localStorage.setItem('bt_theme', 'dark');
                    icon.className = 'fas fa-sun';
                }
            });
        }
    }

    // 3. Definir Web Component del Footer
    class FooterComponent extends HTMLElement {
        connectedCallback() {
            this.innerHTML = `
                <footer class="footer">
                    <div class="container footer__container">
                        <div class="footer__info">
                            <p>© 2024 - Vazquez Bernal David Ernesto - Estudiante de Biotecnología</p>
                            <p>Biblioteca de apoyo para Ingeniería en Biotecnología, con código fuente disponible en <a href="https://github.com/DarahRaccoon/Bt_Archive" target="_blank" rel="noopener" class="footer__link">GitHub</a></p>
                        </div>
                        <div class="footer__license">
                            <a rel="license" href="http://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">
                                <img alt="Licencia Creative Commons" style="border-width:0" src="https://i.creativecommons.org/l/by-sa/4.0/88x31.png" />
                            </a>
                        </div>
                    </div>
                </footer>
            `;
        }
    }

    if (!customElements.get('main-header')) {
        customElements.define('main-header', HeaderComponent);
    }
    if (!customElements.get('main-footer')) {
        customElements.define('main-footer', FooterComponent);
    }
})();