/* ==========================================================================
   MOVIEFLIX LOGIC (USER PROFILES, FAVORITES, SEARCH, CUSTOM PLAYER)
   ========================================================================== */

// 1. DATO SEMILLA DE PELÍCULAS Y TRÁILERS
const DEFAULT_VIDEOS = [];

// 2. PALETA DE COLORES Y AVATARES PREDETERMINADOS
const AVATAR_COLORS = {
    purple: "linear-gradient(135deg, #a855f7, #6b21a8)",
    blue: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    red: "linear-gradient(135deg, #ef4444, #b91c1c)",
    green: "linear-gradient(135deg, #10b981, #047857)",
    yellow: "linear-gradient(135deg, #f59e0b, #b45309)",
    pink: "linear-gradient(135deg, #ec4899, #be185d)",
    orange: "linear-gradient(135deg, #f97316, #c2410c)",
    cyan: "linear-gradient(135deg, #06b6d4, #0891b2)",
    teal: "linear-gradient(135deg, #14b8a6, #0f766e)",
    indigo: "linear-gradient(135deg, #6366f1, #4338ca)",
    rose: "linear-gradient(135deg, #f43f5e, #be123c)",
    slate: "linear-gradient(135deg, #64748b, #334155)"
};

const SVG_AVATARS = {
    popcorn: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#f43f5e" /><path d="M30 40 L35 85 L65 85 L70 40 Z" fill="#ffffff" /><path d="M38 40 L41 85 M50 40 L50 85 M62 40 L59 85" stroke="#f43f5e" stroke-width="4" /><circle cx="35" cy="35" r="10" fill="#facc15" /><circle cx="50" cy="30" r="12" fill="#fef08a" /><circle cx="65" cy="35" r="10" fill="#facc15" /><circle cx="43" cy="38" r="8" fill="#facc15" /><circle cx="57" cy="38" r="8" fill="#facc15" /></svg>`,
    glasses: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#3b82f6" /><rect x="15" y="38" width="70" height="24" rx="6" fill="#1e293b" /><rect x="20" y="43" width="26" height="14" rx="3" fill="#ef4444" /><rect x="54" y="43" width="26" height="14" rx="3" fill="#06b6d4" /><rect x="46" y="47" width="8" height="6" fill="#1e293b" /><path d="M22 45 L35 45 M56 45 L69 45" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.6" /></svg>`,
    dragon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#10b981" /><circle cx="35" cy="45" r="8" fill="#ffffff" /><circle cx="65" cy="45" r="8" fill="#ffffff" /><circle cx="37" cy="45" r="4" fill="#111827" /><circle cx="63" cy="45" r="4" fill="#111827" /><circle cx="28" cy="54" r="5" fill="#f43f5e" opacity="0.5" /><circle cx="72" cy="54" r="5" fill="#f43f5e" opacity="0.5" /><path d="M42 52 Q50 48 58 52 L58 58 Q50 62 42 58 Z" fill="#047857" /><circle cx="46" cy="55" r="1.5" fill="#111827" /><circle cx="54" cy="55" r="1.5" fill="#111827" /><polygon points="44,58 48,58 46,63" fill="#ffffff" /><polygon points="52,58 56,58 54,63" fill="#ffffff" /><path d="M30 30 Q25 15 15 22 Q23 27 28 32 Z" fill="#fbbf24" /><path d="M70 30 Q75 15 85 22 Q77 27 72 32 Z" fill="#fbbf24" /></svg>`,
    robot: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#6366f1" /><rect x="15" y="42" width="6" height="16" rx="2" fill="#fbbf24" /><rect x="79" y="42" width="6" height="16" rx="2" fill="#fbbf24" /><rect x="22" y="28" width="56" height="44" rx="8" fill="#cbd5e1" /><rect x="28" y="34" width="44" height="24" rx="4" fill="#1e293b" /><circle cx="40" cy="46" r="4" fill="#22c55e" /><circle cx="60" cy="46" r="4" fill="#22c55e" /><line x1="38" y1="53" x2="62" y2="53" stroke="#22c55e" stroke-width="2" stroke-linecap="round" /><rect x="47" y="16" width="6" height="12" fill="#94a3b8" /><circle cx="50" cy="14" r="5" fill="#ef4444" /></svg>`,
    ghost: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#ec4899" /><path d="M30 72 C30 35, 70 35, 70 72 C70 75, 65 75, 60 72 C55 70, 45 70, 40 72 C35 75, 30 75, 30 72 Z" fill="#ffffff" /><circle cx="42" cy="50" r="4.5" fill="#2563eb" /><circle cx="58" cy="50" r="4.5" fill="#2563eb" /><circle cx="44" cy="50" r="2" fill="#000000" /><circle cx="60" cy="50" r="2" fill="#000000" /><circle cx="36" cy="56" r="3" fill="#f43f5e" opacity="0.4" /><circle cx="64" cy="56" r="3" fill="#f43f5e" opacity="0.4" /></svg>`,
    gamer: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#f59e0b" /><path d="M22 38 C32 38, 42 42, 50 42 C58 42, 68 38, 78 38 C88 38, 88 68, 78 68 C74 68, 68 60, 50 60 C32 60, 26 68, 22 68 C12 68, 12 38, 22 38 Z" fill="#1e293b" /><path d="M32 46 H36 V50 H40 V54 H36 V58 H32 V54 H28 V50 H32 Z" fill="#94a3b8" /><circle cx="64" cy="54" r="3.5" fill="#ef4444" /><circle cx="72" cy="48" r="3.5" fill="#3b82f6" /></svg>`,
    crown: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#8b5cf6" /><polygon points="20,70 80,70 85,35 65,50 50,25 35,50 15,35" fill="#f59e0b" /><rect x="20" y="65" width="60" height="8" rx="2" fill="#d97706" /><circle cx="50" cy="25" r="3.5" fill="#ef4444" /><circle cx="15" cy="35" r="3" fill="#3b82f6" /><circle cx="85" cy="35" r="3" fill="#3b82f6" /><circle cx="35" cy="69" r="2" fill="#22c55e" /><circle cx="50" cy="69" r="2" fill="#ef4444" /><circle cx="65" cy="69" r="2" fill="#22c55e" /></svg>`,
    cat: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="#14b8a6" /><polygon points="22,48 35,22 45,40" fill="#e2e8f0" /><polygon points="26,45 34,26 41,39" fill="#fda4af" /><polygon points="78,48 65,22 55,40" fill="#e2e8f0" /><polygon points="74,45 66,26 59,39" fill="#fda4af" /><circle cx="50" cy="60" r="28" fill="#e2e8f0" /><ellipse cx="40" cy="55" rx="3.5" ry="5" fill="#1e293b" /><ellipse cx="60" cy="55" rx="3.5" ry="5" fill="#1e293b" /><polygon points="48,63 52,63 50,65" fill="#fda4af" /><path d="M46 67 Q50 70 50 67 Q50 70 54 67" stroke="#1e293b" stroke-width="2" stroke-linecap="round" fill="none" /><circle cx="32" cy="63" r="3" fill="#f43f5e" opacity="0.4" /><circle cx="68" cy="63" r="3" fill="#f43f5e" opacity="0.4" /></svg>`
};

const DEFAULT_AVATAR_IMAGES = {};
for (const [key, svg] of Object.entries(SVG_AVATARS)) {
    DEFAULT_AVATAR_IMAGES[key] = `data:image/svg+xml;base64,${btoa(svg)}`;
}

// 3. ESTADOS DE LA APLICACIÓN
let profiles = [];
let activeProfile = null;
let customVideos = []; // Representa customMovies

Object.defineProperty(window, "profiles", {
    get: () => profiles,
    set: (val) => { profiles = Array.isArray(val) ? val : []; }
});

Object.defineProperty(window, "customVideos", {
    get: () => customVideos,
    set: (val) => { customVideos = Array.isArray(val) ? val : []; }
});
let isManagingProfiles = false;
let currentSelectedAvatarType = "color";
let currentSelectedAvatarValue = "purple";
let currentPlatformFilter = "all";

function renderAvatarHTML(profile, className = "avatar-wrapper") {
    if (!profile) return "";
    
    const type = profile.avatarType || "color";
    const value = profile.avatarValue || profile.color || "purple";
    
    if (type === "image") {
        const src = DEFAULT_AVATAR_IMAGES[value] || "Portadas/avatar_popcorn.png";
        return `<div class="${className}"><img src="${src}" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: inherit;"></div>`;
    }
    if (type === "custom" && value) {
        return `<div class="${className}"><img src="${value}" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: inherit;"></div>`;
    }
    
    const bg = AVATAR_COLORS[value] || AVATAR_COLORS.purple;
    const initial = (profile.name || "U").charAt(0).toUpperCase();
    
    let fontSize = "1.8rem";
    if (className.includes("nav")) fontSize = "0.9rem";
    else if (className.includes("sidebar")) fontSize = "1.1rem";
    else if (className.includes("dropdown")) fontSize = "0.75rem";
    
    return `
        <div class="${className}" style="background: ${bg}; display: flex; align-items: center; justify-content: center;">
            <span style="color: white; font-size: ${fontSize}; font-weight: 700; user-select: none;">${initial}</span>
        </div>
    `;
}

function setAvatarOnElement(element, profile, typeSize = "nav") {
    if (!element || !profile) return;
    
    const type = profile.avatarType || "color";
    const value = profile.avatarValue || profile.color || "purple";
    
    element.style.background = "none";
    element.style.display = "flex";
    element.style.alignItems = "center";
    element.style.justifyContent = "center";
    
    if (type === "image") {
        const src = DEFAULT_AVATAR_IMAGES[value] || "Portadas/avatar_popcorn.png";
        element.innerHTML = `<img src="${src}" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: inherit;">`;
    } else if (type === "custom" && value) {
        element.innerHTML = `<img src="${value}" alt="Avatar" style="width: 100%; height: 100%; object-fit: cover; border-radius: inherit;">`;
    } else {
        const bg = AVATAR_COLORS[value] || AVATAR_COLORS.purple;
        const initial = (profile.name || "U").charAt(0).toUpperCase();
        element.style.background = bg;
        let fontSize = "1.8rem";
        if (typeSize === "nav") fontSize = "0.9rem";
        else if (typeSize === "sidebar") fontSize = "1.1rem";
        else if (typeSize === "dropdown") fontSize = "0.75rem";
        element.innerHTML = `<span style="color: white; font-size: ${fontSize}; font-weight: 700; user-select: none;">${initial}</span>`;
    }
}

let sessionVideoBlobs = {};
let formSeasons = []; // Temporadas y capítulos en el formulario actual
let editingVideoId = null; // ID del video siendo editado (null si estamos agregando)

let profileSlideshowInterval = null;
let profileSlideshowIndex = 0;
let profileSlideshowPosters = [];

// Elementos DOM
const loginScreen = document.getElementById("login-screen");
const loginSubmitBtn = document.getElementById("login-submit-btn");
const loginEmailInput = document.getElementById("login-email");
const loginPasswordInput = document.getElementById("login-password");
const loginErrorMsg = document.getElementById("login-error-msg");
const profileScreen = document.getElementById("profile-selector-screen");
const mainDashboard = document.getElementById("main-dashboard");
const profilesGrid = document.getElementById("profiles-grid");
const manageProfilesBtn = document.getElementById("manage-profiles-btn");
const profileLinkGoogle = document.getElementById("profile-link-google");
const profileLogoutLink = document.getElementById("profile-logout-link");
const dropdownLinkGoogle = document.getElementById("dropdown-link-google");
const dropdownLogoutApp = document.getElementById("dropdown-logout-app");

// DOM Navbar
const navbar = document.getElementById("navbar");
const navProfileAvatar = document.getElementById("nav-profile-avatar");
const navProfileName = document.getElementById("nav-profile-name");
const currentProfileTrigger = document.getElementById("current-profile-trigger");
const profileDropdown = document.getElementById("profile-dropdown");
const dropdownProfilesList = document.getElementById("dropdown-profiles-list");
const dropdownManageProfiles = document.getElementById("dropdown-manage-profiles");
const dropdownExitProfile = document.getElementById("dropdown-exit-profile");

// DOM Menú de Hamburguesa Móvil (Sidebar)
const hamburgerMenuBtn = document.getElementById("hamburger-menu-btn");
const mobileMenuOverlay = document.getElementById("mobile-menu-overlay");
const mobileMenuCloseBtn = document.getElementById("mobile-menu-close");
const mobileMenuBackdrop = document.getElementById("mobile-menu-backdrop");
const mobileNavAddSidebar = document.getElementById("mobile-nav-add-sidebar");
const sidebarProfileAvatar = document.getElementById("sidebar-profile-avatar");
const sidebarProfileName = document.getElementById("sidebar-profile-name");

// DOM Buscador
const searchToggleBtn = document.getElementById("search-toggle-btn");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");

// DOM Hero
const heroBanner = document.getElementById("hero-banner");
const heroBgContainer = document.getElementById("hero-bg-container");
const heroTitle = document.getElementById("hero-title");
const heroDescription = document.getElementById("hero-description");
const heroYear = document.getElementById("hero-year");
const heroDuration = document.getElementById("hero-duration");
const heroCategory = document.getElementById("hero-category");
const heroPlayBtn = document.getElementById("hero-play-btn");
const heroInfoBtn = document.getElementById("hero-info-btn");

// DOM Content
const mainContent = document.getElementById("main-content");

// DOM Modales
const videoDetailsModal = document.getElementById("video-details-modal");
const detailsCloseBtn = document.getElementById("details-close-btn");
const detailsBackdrop = document.getElementById("details-backdrop");
const detailsPlayBtn = document.getElementById("details-play-btn");
const detailsEpisodesBtn = document.getElementById("details-episodes-btn");
const detailsBackToInfoBtn = document.getElementById("details-back-to-info-btn");
const episodesScrollDownBtn = document.getElementById("episodes-scroll-down-btn");
const episodesScrollUpBtn = document.getElementById("episodes-scroll-up-btn");
const detailsFavoriteBtn = document.getElementById("details-favorite-btn");
const detailsWatchedBtn = document.getElementById("details-watched-btn");
const detailsDeleteBtn = document.getElementById("details-delete-btn");
const detailsEditBtn = document.getElementById("details-edit-btn");
const detailsHero = document.getElementById("details-hero");
const detailsTitle = document.getElementById("details-title");
const detailsYear = document.getElementById("details-year");
const detailsDuration = document.getElementById("details-duration");
const detailsCategory = document.getElementById("details-category");
const detailsDescription = document.getElementById("details-description");
const detailsAuthor = document.getElementById("details-author");
const detailsPeople = document.getElementById("details-people");
const detailsTags = document.getElementById("details-tags");
const detailsMatch = document.getElementById("details-match");
const similarGrid = document.getElementById("similar-grid");

// Modal Agregar Video (Película)
const navAddVideo = document.getElementById("nav-add-video");
const addVideoModal = document.getElementById("add-video-modal");
const addVideoCloseBtn = document.getElementById("add-video-close-btn");
const addVideoBackdrop = document.getElementById("add-video-backdrop");
const addVideoForm = document.getElementById("add-video-form");
const addVideoCancel = document.getElementById("add-video-cancel");

// Modal Ruleta Recomendación
const navRandomVideo = document.getElementById("nav-random-video");
const mobileNavRandom = document.getElementById("mobile-nav-random");
const bottomSheetRandom = document.getElementById("bottom-sheet-random");
const rouletteModal = document.getElementById("roulette-modal");
const rouletteCloseBtn = document.getElementById("roulette-close-btn");
const rouletteBackdrop = document.getElementById("roulette-backdrop");
const rouletteSpinBtn = document.getElementById("roulette-spin-btn");
const rouletteTrack = document.getElementById("roulette-track");
const rouletteViewport = document.getElementById("roulette-viewport");
const rouletteResultContainer = document.getElementById("roulette-result-container");
const resultPoster = document.getElementById("result-poster");
const resultTitle = document.getElementById("result-title");
const resultYear = document.getElementById("result-year");
const resultCategory = document.getElementById("result-category");
const resultDuration = document.getElementById("result-duration");
const resultDescription = document.getElementById("result-description");
const resultPlayBtn = document.getElementById("result-play-btn");
const resultInfoBtn = document.getElementById("result-info-btn");

// Selectores para Series (Temporadas y Capítulos)
const videoTypeSelect = document.getElementById("video-type");
const formMovieVideoSection = document.getElementById("form-movie-video-section");
const formSeriesEpisodesSection = document.getElementById("form-series-episodes-section");
const seasonsContainer = document.getElementById("seasons-container");
const btnAddSeason = document.getElementById("btn-add-season");
const cuevanaAutofillUrl = document.getElementById("cuevana-autofill-url");
const btnCuevanaAutofill = document.getElementById("btn-cuevana-autofill");
const videoServersHelper = document.getElementById("video-servers-helper");
const videoServersSelect = document.getElementById("video-servers-select");

const modalSeriesEpisodesSection = document.getElementById("modal-series-episodes-section");
const seasonSelector = document.getElementById("season-selector");
const episodesList = document.getElementById("episodes-list");

// Modal Perfil
const profileModal = document.getElementById("profile-modal");
const profileModalCloseBtn = document.getElementById("profile-modal-close-btn");
const profileModalBackdrop = document.getElementById("profile-modal-backdrop");
const profileForm = document.getElementById("profile-form");
const profileNameInput = document.getElementById("profile-name");
const profileEditIdInput = document.getElementById("profile-edit-id");
const profileModalSubmitBtn = document.getElementById("profile-modal-submit-btn");
const profileModalCancelBtn = document.getElementById("profile-modal-cancel");
const avatarOpts = document.querySelectorAll(".avatar-opt");

// Reproductor de Video Customizado
const playerContainer = document.getElementById("fullscreen-video-player");
const videoElement = document.getElementById("main-html5-video");
const playerLoader = document.getElementById("player-loader");
const playerControls = document.getElementById("player-controls-overlay");
const playerBackBtn = document.getElementById("player-back-btn");
const playerTitleDisplay = document.getElementById("player-title-display");
const playerSubtitleDisplay = document.getElementById("player-subtitle-display");
const centerPlayBtn = document.getElementById("center-play-btn");
const centerPlayIcon = document.getElementById("center-play-icon");

const playerProgressContainer = document.getElementById("player-progress-container");
const playerCurrentProgress = document.getElementById("player-current-progress");
const playerBuffer = document.getElementById("player-buffer");
const playerHoverTime = document.getElementById("player-hover-time");

const ctrlPlayBtn = document.getElementById("ctrl-play-btn");
const ctrlRewindBtn = document.getElementById("ctrl-rewind-btn");
const ctrlForwardBtn = document.getElementById("ctrl-forward-btn");
const ctrlNextEpisodeBtn = document.getElementById("ctrl-next-episode-btn");
const playerNextEpisodeTopBtn = document.getElementById("player-next-episode-top-btn");
const ctrlVolumeBtn = document.getElementById("ctrl-volume-btn");
const ctrlVolumeSlider = document.getElementById("ctrl-volume-slider");
const timeCurrent = document.getElementById("time-current");
const timeDuration = document.getElementById("time-duration");

const ctrlSpeedBtn = document.getElementById("ctrl-speed-btn");
const speedOptionsContainer = document.getElementById("speed-options");
const ctrlFullscreenBtn = document.getElementById("ctrl-fullscreen-btn");

// Variable auxiliar de video abierto actualmente
let currentActiveVideo = null;
let controlsTimeout = null;

// Mapa legible de géneros para las filas
const GENDER_NAMES = {
    Accion: "Acción y Aventura",
    SciFi: "Ciencia Ficción y Fantasía",
    Drama: "Drama",
    Romance: "Romance",
    Comedia: "Comedia",
    Terror: "Terror y Suspenso",
    Documental: "Documental",
    Animacion: "Animación y Anime",
    Anime: "Anime",
    Infantil: "Familiar e Infantil",
    CanalTV: "Canal de TV"
};

// ==========================================================================
// 4. FUNCIONES DE INICIALIZACIÓN
// ==========================================================================

function initApp() {
    // Inicializar iconos
    lucide.createIcons();
    
    // Cargar base de datos local
    loadFromLocalStorage();

    // Lógica de autenticación del sitio (contraseña maestra erison2)
    setupSiteAuthentication();

    // Eventos globales
    setupGlobalEvents();

    // Sincronizar con el servidor de forma asíncrona
    syncWithServer().then(() => {
        // Registrar Service Worker para soporte PWA
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('./sw.js')
                .then(reg => console.log('Service Worker registrado con éxito:', reg.scope))
                .catch(err => console.error('Error al registrar el Service Worker:', err));
        }
    });
}

async function setupSiteAuthentication() {
    stopProfileSlideshow();
    let hasSession = false;
    if (window.supabaseClient) {
        const { data } = await window.supabaseClient.auth.getSession();
        hasSession = Boolean(data && data.session && data.session.user);
    }

    if (hasSession) {
        loginScreen.classList.add("hidden");
        loginScreen.classList.remove("active");
        profileScreen.classList.remove("hidden");
        profileScreen.classList.add("active");
        if (typeof window.updateAdminButtonsVisibility === "function") {
            window.updateAdminButtonsVisibility();
        }
        renderProfilesScreen();
    } else {
        loginScreen.classList.remove("hidden");
        loginScreen.classList.add("active");
        profileScreen.classList.remove("active");
        profileScreen.classList.add("hidden");
        if (typeof window.updateAdminButtonsVisibility === "function") {
            window.updateAdminButtonsVisibility();
        }
        if (loginEmailInput) loginEmailInput.focus();
    }

    const executeLogin = async () => {
        const email = loginEmailInput ? loginEmailInput.value.trim() : "";
        const password = loginPasswordInput ? loginPasswordInput.value : "";

        if (!email || !password || typeof window.supabaseSignIn !== "function") {
            loginErrorMsg.textContent = "Ingresa tu correo y contraseña registrados en Supabase.";
            loginErrorMsg.classList.remove("hidden");
            return;
        }

        if (loginSubmitBtn) loginSubmitBtn.disabled = true;
        const { user, error } = await window.supabaseSignIn(email, password);
        if (loginSubmitBtn) loginSubmitBtn.disabled = false;

        if (user && !error) {
            loginErrorMsg.classList.add("hidden");
            loginScreen.classList.add("hidden");
            loginScreen.classList.remove("active");
            profileScreen.classList.remove("hidden");
            profileScreen.classList.add("active");
            if (typeof window.updateAdminButtonsVisibility === "function") {
                window.updateAdminButtonsVisibility();
            }
            renderProfilesScreen();
        } else {
            loginErrorMsg.textContent = (error && error.message) ? error.message : "Credenciales incorrectas o usuario no registrado.";
            loginErrorMsg.classList.remove("hidden");
            if (loginPasswordInput) {
                loginPasswordInput.value = "";
                loginPasswordInput.focus();
            }
        }
    };

    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.onsubmit = (e) => {
            e.preventDefault();
            executeLogin();
        };
    }

    if (loginSubmitBtn) {
        loginSubmitBtn.onclick = (e) => {
            e.preventDefault();
            executeLogin();
        };
    }
}

function isLocalBackend() {
    const hostname = window.location.hostname;
    const port = window.location.port;
    const protocol = window.location.protocol;

    if (protocol === 'file:') {
        return false;
    }

    if (hostname.includes("github.io")) {
        return false;
    }

    const isLocal = hostname === 'localhost' || 
                    hostname === '127.0.0.1' || 
                    hostname.startsWith('192.168.') || 
                    hostname.startsWith('10.') || 
                    hostname.startsWith('172.') ||
                    (port !== '' && port !== '80' && port !== '443');

    return isLocal;
}

function syncWithServer() {
    if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') {
        return Promise.resolve();
    }
    
    const localBackend = isLocalBackend();
    
    return fetch(`movies_db.json`, { cache: 'no-cache' })
        .then(responseMovies => {
            if (responseMovies.status === 200) {
                return responseMovies.json().then(serverMovies => {
                    if (Array.isArray(serverMovies)) {
                        customVideos = serverMovies;
                    }
                });
            } else if (responseMovies.status === 404) {
                if (customVideos.length > 0 && localBackend) {
                    saveCustomVideos();
                }
            }
        })
        .then(() => {
            // Si no estamos en un servidor local con backend (ej. en GitHub Pages)
            // y ya existen perfiles locales guardados en localStorage, NO los sobrescribimos
            // con el profiles_db.json del servidor que viene por defecto/vacío.
            const savedProfiles = localStorage.getItem("movieflix_profiles");
            if (!localBackend && savedProfiles) {
                return Promise.resolve();
            }
            
            return fetch(`profiles_db.json`, { cache: 'no-cache' });
        })
        .then(responseProfiles => {
            if (!responseProfiles) return; // Saltado por tener perfiles locales en GitHub Pages
            
            if (responseProfiles.status === 200) {
                return responseProfiles.json().then(serverProfiles => {
                    if (Array.isArray(serverProfiles)) {
                        profiles = serverProfiles;
                        localStorage.setItem("movieflix_profiles", JSON.stringify(profiles));
                    }
                });
            } else if (responseProfiles.status === 404) {
                if (profiles.length > 0 && localBackend) {
                    saveProfiles();
                }
            }
        })
        .then(() => {
            if (activeProfile) {
                renderVideoRows();
                setupHeroBanner();
            } else {
                renderProfilesScreen();
            }
        })
        .catch(err => {
            console.warn("La sincronización asíncrona con el servidor falló (servidor estático o sin API):", err);
        });
}

function checkMasterPassword() {
    if (typeof window.isSupabaseAdmin === "function" && window.isSupabaseAdmin()) {
        return true;
    }
    alert("Acceso restringido: solo los usuarios administradores de Supabase pueden realizar esta acción.");
    return false;
}

function loadFromLocalStorage() {
    // Cargar perfiles (con prefijo de movieflix)
    const savedProfiles = localStorage.getItem("movieflix_profiles");
    if (savedProfiles) {
        profiles = JSON.parse(savedProfiles);
        // Garantizar que todos los perfiles tengan favoritos e historial inicializados
        profiles.forEach(p => {
            if (!p.favorites) p.favorites = [];
            if (!p.history) p.history = [];
            if (!p.watched) p.watched = [];
        });
    } else {
        // Perfiles iniciales por defecto
        profiles = [
            { id: "p1", name: "Cinefilo", color: "purple", favorites: [], history: [], watched: [] },
            { id: "p2", name: "Invitado", color: "blue", favorites: [], history: [], watched: [] }
        ];
        saveProfiles();
    }

    // Limpiar antigua caché pesada del catálogo en localStorage si existiera
    localStorage.removeItem("movieflix_custom_movies");
}

function saveProfiles() {
    localStorage.setItem("movieflix_profiles", JSON.stringify(profiles));
    if (typeof window.syncProfilesToSupabase === "function") {
        window.syncProfilesToSupabase(profiles);
    }
    
    // Solo intentar guardar en el servidor si tenemos un backend local disponible
    if ((window.location.protocol === 'http:' || window.location.protocol === 'https:') && isLocalBackend()) {
        fetch('/api/save-profiles', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(profiles)
        }).catch(err => console.warn("Error al guardar perfiles en el servidor:", err));
    }
}

function saveCustomVideos(syncAllToCloud = false) {
    if (syncAllToCloud && typeof window.syncCustomVideosToSupabase === "function") {
        window.syncCustomVideosToSupabase(customVideos);
    }
    // Solo intentar guardar en el servidor si tenemos un backend local disponible
    if ((window.location.protocol === 'http:' || window.location.protocol === 'https:') && isLocalBackend()) {
        fetch('/api/save-content', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(customVideos)
        }).catch(err => console.warn("Error al guardar películas en el servidor:", err));
    }
}

// Obtiene todas las películas actuales (Semilla + Usuario)
function getAllVideos() {
    return [...DEFAULT_VIDEOS, ...customVideos].map(video => {
        if (video.isLocalFile) {
            // Resolver URL de sesión
            video.url = sessionVideoBlobs[video.id] || "";
        }
        return video;
    });
}

// ==========================================================================
// 5. GESTIÓN DE PERFILES Y EVENTOS DE PERFIL
// ==========================================================================

function renderProfilesScreen() {
    profilesGrid.innerHTML = "";
    isManagingProfiles = false;
    if (manageProfilesBtn) {
        manageProfilesBtn.classList.add("hidden");
    }

    const welcomeTitle = document.getElementById("profile-welcome-title");
    const sbUser = typeof window.getSupabaseUser === "function" ? window.getSupabaseUser() : null;
    const profile = profiles && profiles.length > 0 ? profiles[0] : null;

    if (!profile) {
        if (welcomeTitle) welcomeTitle.innerText = "Cargando tu perfil...";
        startProfileSlideshow();
        return;
    }

    if (welcomeTitle) {
        welcomeTitle.innerText = `¡Bienvenido, ${profile.name}!`;
    }

    const historyCount = Array.isArray(profile.history) ? profile.history.length : 0;
    const favoritesCount = Array.isArray(profile.favorites) ? profile.favorites.length : 0;
    const watchedCount = Array.isArray(profile.watched) ? profile.watched.length : 0;
    const userEmail = sbUser && sbUser.email ? sbUser.email : "";

    const welcomeCard = document.createElement("div");
    welcomeCard.className = "profile-welcome-card";
    welcomeCard.style.cssText = "display:flex; flex-direction:column; align-items:center; gap:16px; width:100%; max-width:380px; margin:0 auto; text-align:center;";
    welcomeCard.innerHTML = `
        <div class="profile-card" id="welcome-avatar-btn" style="margin:0; cursor:pointer;" title="Entrar a MovieFlix">
            <div style="position: relative;">
                ${renderAvatarHTML(profile, "avatar-wrapper")}
            </div>
            <div class="profile-name">${profile.name}</div>
        </div>
        ${userEmail ? `<div style="color: var(--text-muted); font-size: 0.9rem; margin-top: -8px;">${userEmail}</div>` : ""}
        <div style="display:flex; justify-content:center; gap:18px; width:100%; padding:12px 16px; border-radius:12px; background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1); font-size:0.85rem; color:var(--text-muted);">
            <div><strong style="color:#fff; display:block; font-size:1.1rem;">${historyCount}</strong>Historial</div>
            <div><strong style="color:#fff; display:block; font-size:1.1rem;">${favoritesCount}</strong>Mi Lista</div>
            <div><strong style="color:#fff; display:block; font-size:1.1rem;">${watchedCount}</strong>Vistos</div>
        </div>
        <div style="display:flex; gap:10px; width:100%; justify-content:center; margin-top:4px;">
            <button id="welcome-enter-btn" class="profile-btn primary" style="flex:1;">Continuar</button>
            <button id="welcome-edit-btn" class="profile-btn secondary" title="Editar nombre o avatar">Editar perfil</button>
        </div>
    `;

    profilesGrid.appendChild(welcomeCard);

    const enterBtn = document.getElementById("welcome-enter-btn");
    const avatarBtn = document.getElementById("welcome-avatar-btn");
    const editBtn = document.getElementById("welcome-edit-btn");

    if (enterBtn) enterBtn.addEventListener("click", () => selectProfile(profile.id));
    if (avatarBtn) avatarBtn.addEventListener("click", () => selectProfile(profile.id));
    if (editBtn) editBtn.addEventListener("click", () => openProfileModal(profile));

    lucide.createIcons();
    startProfileSlideshow();
}

function selectProfile(profileId) {
    stopProfileSlideshow();
    activeProfile = profiles.find(p => p.id === profileId);
    if (!activeProfile) return;

    // Configurar la interfaz principal
    navProfileName.innerText = activeProfile.name;
    setAvatarOnElement(navProfileAvatar, activeProfile, "nav");

    // Configurar la interfaz del sidebar móvil
    if (sidebarProfileName && sidebarProfileAvatar) {
        sidebarProfileName.innerText = activeProfile.name;
        setAvatarOnElement(sidebarProfileAvatar, activeProfile, "sidebar");
    }

    // Configurar el avatar en la barra de navegación inferior móvil
    const mobNavProfileAvatar = document.getElementById("mobile-nav-profile-avatar");
    if (mobNavProfileAvatar) {
        setAvatarOnElement(mobNavProfileAvatar, activeProfile, "nav");
    }

    // Cambiar pantalla
    profileScreen.classList.remove("active");
    profileScreen.classList.add("hidden");
    mainDashboard.classList.remove("hidden");
    mainDashboard.classList.add("active");

    // Limpiar buscador al entrar
    searchInput.value = "";
    document.getElementById("search-box").classList.remove("active");
    clearSearchBtn.classList.add("hidden");

    // Cargar Hero y Filas de Videos
    setupHeroBanner();
    renderVideoRows();
    updateDropdownProfiles();
}

function startProfileSlideshow() {
    if (profileSlideshowInterval) return; // Ya está corriendo

    // Filtrar películas/series/animes reales, excluyendo canales de TV
    const videos = getAllVideos().filter(v => v.platform !== "tv" && v.category !== "CanalTV");
    profileSlideshowPosters = videos
        .map(v => v.poster || v.img) // Obtener poster, o img de fallback
        .filter(url => url && url.trim() !== ""); // Filtrar URLs y base64 válidas

    if (profileSlideshowPosters.length === 0) {
        profileSlideshowPosters = [
            "https://images.unsplash.com/photo-1616530940355-351fabd9524b?q=80&w=1000",
            "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000",
            "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=1000"
        ];
    }

    const slide1 = document.getElementById("profile-slide-1");
    const slide2 = document.getElementById("profile-slide-2");
    if (!slide1 || !slide2) return;

    profileSlideshowIndex = 0;
    slide1.style.backgroundImage = `url('${profileSlideshowPosters[profileSlideshowIndex]}')`;
    slide1.style.opacity = 1;
    slide2.style.opacity = 0;

    let activeSlide = 1;

    profileSlideshowInterval = setInterval(() => {
        profileSlideshowIndex = (profileSlideshowIndex + 1) % profileSlideshowPosters.length;
        const nextPosterUrl = profileSlideshowPosters[profileSlideshowIndex];

        if (activeSlide === 1) {
            slide2.style.backgroundImage = `url('${nextPosterUrl}')`;
            slide2.style.opacity = 1;
            slide1.style.opacity = 0;
            activeSlide = 2;
        } else {
            slide1.style.backgroundImage = `url('${nextPosterUrl}')`;
            slide1.style.opacity = 1;
            slide2.style.opacity = 0;
            activeSlide = 1;
        }
    }, 4000);
}

function stopProfileSlideshow() {
    if (profileSlideshowInterval) {
        clearInterval(profileSlideshowInterval);
        profileSlideshowInterval = null;
    }
}

function deleteProfile(id) {
    if (profiles.length <= 1) {
        alert("Debe existir al menos un perfil en la cuenta.");
        return;
    }
    if (confirm("¿Estás seguro de que deseas eliminar este perfil? Se perderán todos sus favoritos.")) {
        profiles = profiles.filter(p => p.id !== id);
        saveProfiles();
        renderProfilesScreen();
    }
}

function openProfileModal(profile = null) {
    const customAvatarInput = document.getElementById("profile-custom-avatar-input");
    const customAvatarPreview = document.getElementById("custom-avatar-preview");
    const customAvatarFilename = document.getElementById("custom-avatar-filename");
    
    if (customAvatarInput) customAvatarInput.value = "";
    if (customAvatarFilename) customAvatarFilename.innerText = "Ningún archivo";
    if (customAvatarPreview) {
        customAvatarPreview.innerHTML = `<i data-lucide="upload" style="width: 18px; height: 18px; color: var(--text-muted);"></i>`;
        customAvatarPreview.style.backgroundImage = "none";
        customAvatarPreview.dataset.value = "";
    }
    
    if (profile) {
        document.getElementById("profile-modal-title").innerText = "Editar Perfil";
        profileNameInput.value = profile.name;
        profileEditIdInput.value = profile.id;
        
        currentSelectedAvatarType = profile.avatarType || "color";
        currentSelectedAvatarValue = profile.avatarValue || profile.color || "purple";
    } else {
        document.getElementById("profile-modal-title").innerText = "Crear Perfil";
        profileNameInput.value = "";
        profileEditIdInput.value = "";
        
        currentSelectedAvatarType = "color";
        currentSelectedAvatarValue = "purple";
    }

    if (currentSelectedAvatarType === "custom" && customAvatarPreview) {
        customAvatarPreview.innerHTML = "";
        customAvatarPreview.style.backgroundImage = `url('${currentSelectedAvatarValue}')`;
        customAvatarPreview.style.backgroundSize = "cover";
        customAvatarPreview.style.backgroundPosition = "center";
        customAvatarPreview.dataset.value = currentSelectedAvatarValue;
        customAvatarFilename.innerText = "Imagen subida";
    }

    const modalAvatarOpts = document.querySelectorAll("#profile-modal .avatar-opt");
    modalAvatarOpts.forEach(opt => {
        const type = opt.dataset.type;
        const val = opt.dataset.value;
        if (type === currentSelectedAvatarType && val === currentSelectedAvatarValue) {
            opt.classList.add("selected");
        } else {
            opt.classList.remove("selected");
        }
    });

    lucide.createIcons();
    profileModal.classList.remove("hidden");
    profileNameInput.focus();
}

function closeProfileModal() {
    profileModal.classList.add("hidden");
}

function handleProfileSubmit(e) {
    e.preventDefault();
    const name = profileNameInput.value.trim();
    const editId = profileEditIdInput.value;

    if (!name) return;

    if (editId) {
        const profile = profiles.find(p => p.id === editId);
        if (profile) {
            profile.name = name;
            profile.avatarType = currentSelectedAvatarType;
            profile.avatarValue = currentSelectedAvatarValue;
            profile.color = currentSelectedAvatarType === "color" ? currentSelectedAvatarValue : "purple";
        }
    } else {
        const newProfile = {
            id: "p_" + Date.now(),
            name: name,
            avatarType: currentSelectedAvatarType,
            avatarValue: currentSelectedAvatarValue,
            color: currentSelectedAvatarType === "color" ? currentSelectedAvatarValue : "purple",
            favorites: [],
            history: []
        };
        profiles.push(newProfile);
    }

    saveProfiles();
    closeProfileModal();
    renderProfilesScreen();

    if (activeProfile && activeProfile.id === editId) {
        activeProfile = profiles.find(p => p.id === editId);
        selectProfile(editId);
    }
}

function updateDropdownProfiles() {
    dropdownProfilesList.innerHTML = "";
    const otherProfiles = profiles.filter(p => p.id !== activeProfile.id);

    otherProfiles.forEach(profile => {
        const item = document.createElement("div");
        item.className = "dropdown-profile-item";
        item.innerHTML = `
            <div class="dropdown-avatar" id="drop-avatar-${profile.id}"></div>
            <span>${profile.name}</span>
        `;
        item.addEventListener("click", () => {
            profileDropdown.classList.add("hidden");
            selectProfile(profile.id);
        });
        dropdownProfilesList.appendChild(item);

        const dropAvatar = item.querySelector(`#drop-avatar-${profile.id}`);
        setAvatarOnElement(dropAvatar, profile, "dropdown");
    });
}

// Toggle administrador de perfiles
function toggleProfileManagement() {
    isManagingProfiles = !isManagingProfiles;
    
    const cards = document.querySelectorAll(".profile-card:not(.add-profile-card)");
    cards.forEach(card => {
        if (isManagingProfiles) {
            card.classList.add("managing");
        } else {
            card.classList.remove("managing");
        }
    });

    if (isManagingProfiles) {
        manageProfilesBtn.innerText = "Listo";
        manageProfilesBtn.classList.remove("secondary");
        manageProfilesBtn.classList.add("primary");
    } else {
        manageProfilesBtn.innerText = "Administrar perfiles";
        manageProfilesBtn.classList.remove("primary");
        manageProfilesBtn.classList.add("secondary");
    }
}

// ==========================================================================
// 6. MOTOR DE RECOMENDACIÓN E INYECCIÓN DE PORTADA (HERO BANNER)
// ==========================================================================

function getRecommendations() {
    const allVideos = getAllVideos();
    if (!activeProfile || !activeProfile.favorites || activeProfile.favorites.length === 0) {
        // Sin favoritos: Recomendaciones por defecto
        return allVideos.slice(0, 4); 
    }

    // Contar las categorías favoritas del usuario
    const favCategories = {};
    activeProfile.favorites.forEach(favId => {
        const video = allVideos.find(v => v.id === favId);
        if (video) {
            favCategories[video.category] = (favCategories[video.category] || 0) + 1;
        }
    });

    // Ordenar categorías por popularidad
    const sortedCategories = Object.keys(favCategories).sort((a, b) => favCategories[b] - favCategories[a]);

    // Filtrar videos que no sean ya favoritos, priorizando las categorías preferidas
    let recommended = allVideos.filter(v => !activeProfile.favorites.includes(v.id));

    recommended.sort((a, b) => {
        const indexA = sortedCategories.indexOf(a.category);
        const indexB = sortedCategories.indexOf(b.category);

        // Si están en categorías favoritas, priorizar la de mayor peso
        if (indexA !== -1 && indexB !== -1) {
            return indexA - indexB;
        } else if (indexA !== -1) {
            return -1; // Priorizar A
        } else if (indexB !== -1) {
            return 1; // Priorizar B
        }
        return 0; // Sin prioridad específica
    });

    return recommended.slice(0, 6);
}

const AGE_RATINGS = {
    m1: "13+",
    m2: "16+",
    m3: "Apto",
    m4: "13+",
    m5: "Apto",
    m6: "7+",
    m7: "16+",
    m8: "13+"
};

function setupHeroBanner() {
    const allVideos = getAllVideos();
    if (allVideos.length === 0) {
        heroBanner.classList.add("hidden");
        return;
    }
    
    // Elegir una película aleatoria
    const randomIndex = Math.floor(Math.random() * allVideos.length);
    const featured = allVideos[randomIndex];
    currentActiveVideo = featured;

    // Miniatura de fondo
    heroBgContainer.innerHTML = "";
    if (featured.poster) {
        const bgImg = document.createElement("img");
        bgImg.src = featured.poster;
        bgImg.alt = featured.title;
        bgImg.className = "hero-bg-img";
        heroBgContainer.appendChild(bgImg);
    } else {
        // Gradiente decorativo si no hay imagen
        const gradientBg = document.createElement("div");
        gradientBg.style.width = "100%";
        gradientBg.style.height = "100%";
        gradientBg.style.background = `linear-gradient(135deg, ${getRandomHexColor()}, ${getRandomHexColor()})`;
        heroBgContainer.appendChild(gradientBg);
    }

    heroTitle.innerText = featured.title;
    heroDescription.innerText = featured.description;
    heroYear.innerText = featured.year;
    heroDuration.innerText = featured.duration;
    heroCategory.innerText = GENDER_NAMES[featured.category] || featured.category;

    // Agregar el badge de edad (Rating) a la derecha al estilo Netflix
    const oldRating = heroBanner.querySelector(".hero-age-rating");
    if (oldRating) oldRating.remove();

    const ratingBadge = document.createElement("div");
    ratingBadge.className = "hero-age-rating";
    ratingBadge.innerText = AGE_RATINGS[featured.id] || "13+";
    heroBanner.appendChild(ratingBadge);

    // Play / Info Actions
    heroPlayBtn.onclick = () => playVideo(featured);
    heroInfoBtn.onclick = () => openDetailsModal(featured);
}

function getRandomHexColor() {
    const colors = ["#1e1b4b", "#311042", "#111827", "#3b0764", "#0f172a", "#1e293b", "#0f766e", "#1c1917"];
    return colors[Math.floor(Math.random() * colors.length)];
}

// ==========================================================================
// 7. RENDERIZACIÓN DE FILAS (ROWS) DE VIDEOS (PELÍCULAS)
// ==========================================================================

function renderVideoRows(filterType = "all") {
    // Asegurar que el banner y canales estén visibles si no se está buscando
    if (searchInput.value.trim() === "") {
        heroBanner.classList.remove("hidden");
        const channelsSection = document.querySelector(".channels-section");
        if (channelsSection) {
            channelsSection.classList.remove("hidden");
        }
    }

    mainContent.innerHTML = "";
    let allVideos = getAllVideos();

    // Aplicar filtro de plataforma/canal
    if (currentPlatformFilter !== "all") {
        allVideos = allVideos.filter(v => v.platform === currentPlatformFilter);
    }

    if (filterType === "series") {
        allVideos = allVideos.filter(v => v.type === "series");
    } else if (filterType === "movie") {
        allVideos = allVideos.filter(v => v.type === "movie" || !v.type);
    } else if (filterType === "anime") {
        allVideos = allVideos.filter(v => v.category === "Anime");
    }

    if (currentPlatformFilter === "tv") {
        createVideoRow("Canales en Vivo (Televisión)", allVideos, "tv");
        lucide.createIcons({
            attrs: { class: 'lucide' },
            nameAttr: 'data-lucide',
            node: mainContent
        });
        return;
    }

    if (allVideos.length === 0) {
        const emptyRow = document.createElement("div");
        emptyRow.className = "video-row";
        let message = "Aún no hay contenidos agregados en esta sección.";
        if (currentPlatformFilter !== "all") {
            const cardEl = document.querySelector(`.channel-card[data-platform="${currentPlatformFilter}"] .channel-logo-text`);
            const platformName = cardEl ? cardEl.innerText : currentPlatformFilter.toUpperCase();
            message = `No hay contenidos disponibles en el canal de "${platformName}" todavía.`;
        } else {
            if (filterType === "series") message = "Aún no has agregado ninguna serie al catálogo. ¡Haz clic en 'Añadir Contenido' para agregar tu primera serie!";
            if (filterType === "movie") message = "Aún no has agregado ninguna película al catálogo. ¡Haz clic en 'Añadir Contenido' para agregar tu primera película!";
            if (filterType === "anime") message = "Aún no has agregado ningún anime al catálogo. ¡Haz clic en 'Añadir Contenido' para agregar tu primer anime!";
        }
        emptyRow.innerHTML = `
            <h2 class="row-title"><i data-lucide="info"></i> Canal Vacío</h2>
            <div class="row-empty-message">${message}</div>
        `;
        mainContent.appendChild(emptyRow);
        lucide.createIcons({
            attrs: { class: 'lucide' },
            nameAttr: 'data-lucide',
            node: mainContent
        });
        return;
    }

    // Renderizar sección TOP 5 de agregados recientemente
    renderTop5Row();

    // 0. Fila: Continuar viendo (Historial, aplicando filtro de tipo)
    if (activeProfile && activeProfile.history && activeProfile.history.length > 0) {
        const historyVideos = [];
        activeProfile.history.forEach(h => {
            if (filterType === "series" && h.type !== "series") return;
            if (filterType === "movie" && h.type !== "movie") return;
            
            const catalogVideo = allVideos.find(v => v.id === h.id);
            if (catalogVideo) {
                const displayVideo = { ...catalogVideo };
                displayVideo.progress = h.progress;
                displayVideo.episodeId = h.episodeId;
                displayVideo.episodeTitle = h.episodeTitle;
                displayVideo.currentTime = h.currentTime;
                displayVideo.duration = h.duration;
                historyVideos.push(displayVideo);
            }
        });
        
        if (historyVideos.length > 0) {
            createVideoRow("Continuar viendo", historyVideos, "play-circle");
        }
    }

    // 1. Fila de Recomendados para ti (aplicando filtro de tipo)
    const recommended = getRecommendations().filter(v => {
        if (filterType === "series") return v.type === "series";
        if (filterType === "movie") return v.type === "movie" || !v.type;
        if (filterType === "anime") return v.category === "Anime";
        return true;
    });
    if (recommended.length > 0) {
        createVideoRow("Recomendados para ti", recommended, "sparkles");
    }

    // 2. Fila: Mi Lista (Favoritos, aplicando filtro)
    const favoriteVideos = allVideos.filter(v => activeProfile.favorites.includes(v.id));
    if (favoriteVideos.length > 0) {
        createVideoRow("Mi Lista", favoriteVideos, "check-circle");
    }

    if (filterType === "anime") {
        const animeSeries = allVideos.filter(v => v.type === "series");
        const animeMovies = allVideos.filter(v => v.type === "movie" || !v.type);

        if (animeSeries.length > 0) {
            createVideoRow("Series de Anime", animeSeries, "tv");
        }
        if (animeMovies.length > 0) {
            createVideoRow("Películas de Anime", animeMovies, "film");
        }
        
        lucide.createIcons({
            attrs: { class: 'lucide' },
            nameAttr: 'data-lucide',
            node: mainContent
        });
        return;
    }

    // 3. Filas por categorías de Cine
    const categories = [
        { name: "Acción y Aventura", key: "Accion", icon: "flame" },
        { name: "Ciencia Ficción y Fantasía", key: "SciFi", icon: "rocket" },
        { name: "Drama", key: "Drama", icon: "film" },
        { name: "Romance", key: "Romance", icon: "heart" },
        { name: "Comedia", key: "Comedia", icon: "smile" },
        { name: "Terror y Suspenso", key: "Terror", icon: "ghost" },
        { name: "Documental", key: "Documental", icon: "compass" },
        { name: "Animación y Anime", key: "Animacion", icon: "clapperboard" },
        { name: "Anime", key: "Anime", icon: "sparkles" },
        { name: "Familiar e Infantil", key: "Infantil", icon: "baby" },
        { name: "Canales de TV en Vivo", key: "CanalTV", icon: "tv" }
    ];

    categories.forEach(cat => {
        const catVideos = allVideos.filter(v => v.category === cat.key);
        if (catVideos.length > 0) {
            createVideoRow(cat.name, catVideos, cat.icon);
        }
    });

    lucide.createIcons({
        attrs: { class: 'lucide' },
        nameAttr: 'data-lucide',
        node: mainContent
    });
}

function createVideoRow(title, videosList, iconName) {
    const row = document.createElement("div");
    row.className = "video-row";

    const titleHTML = `
        <h2 class="row-title">
            <i data-lucide="${iconName}"></i> ${title}
        </h2>
    `;

    const rowContainer = document.createElement("div");
    rowContainer.className = "row-container";

    const btnLeft = document.createElement("button");
    btnLeft.className = "row-nav-btn left";
    btnLeft.innerHTML = `<i data-lucide="chevron-left"></i>`;

    const btnRight = document.createElement("button");
    btnRight.className = "row-nav-btn right";
    btnRight.innerHTML = `<i data-lucide="chevron-right"></i>`;

    const rowInner = document.createElement("div");
    rowInner.className = "row-inner";

    // Función para renderizar las tarjetas del carrusel
    let cardsRendered = false;
    const renderCards = () => {
        if (cardsRendered) return;
        cardsRendered = true;

        videosList.forEach(video => {
            const card = document.createElement("div");
            card.className = "video-card";

            // Poster
            let posterHTML = "";
            if (video.poster) {
                posterHTML = `<img src="${video.poster}" class="card-poster" alt="${video.title}" loading="lazy" decoding="async">`;
            } else {
                posterHTML = `
                    <div class="card-gradient-bg" style="background: linear-gradient(135deg, ${getRandomHexColor()}, #1e293b)">
                        <span>${video.title}</span>
                    </div>
                `;
            }

            const isFav = activeProfile.favorites.includes(video.id);
            const isWatchedVideo = isWatched(video.id);

            let watchedBadgeHTML = "";
            if (isWatchedVideo) {
                watchedBadgeHTML = `
                    <div class="card-watched-badge" title="Visto">
                        <i data-lucide="eye"></i>
                    </div>
                `;
            }

            let progressBarHTML = "";
            if (video.progress !== undefined && video.progress > 0) {
                const percent = Math.min(Math.max(video.progress * 100, 2), 100);
                progressBarHTML = `
                    <div class="card-progress-bar">
                        <div class="card-progress-fill" style="width: ${percent}%"></div>
                    </div>
                `;
            }

            card.innerHTML = `
                ${posterHTML}
                ${progressBarHTML}
                ${watchedBadgeHTML}
                <div class="card-overlay">
                    <div class="card-title">${video.title}</div>
                    <div class="card-meta">
                        <span class="match">${video.match || 90}% Coincidencia</span>
                        <span>${video.year}</span>
                        <span>${video.duration}</span>
                    </div>
                    <div class="card-controls">
                        <button class="card-ctrl-btn play-card-btn" title="Reproducir Tráiler">
                            <i data-lucide="play"></i>
                        </button>
                        <button class="card-ctrl-btn fav-card-btn ${isFav ? 'active-favorite' : ''}" title="${isFav ? 'Quitar de Mi Lista' : 'Añadir a Mi Lista'}">
                            <i data-lucide="${isFav ? 'check' : 'plus'}"></i>
                        </button>
                        <button class="card-ctrl-btn info-card-btn" title="Más Información">
                            <i data-lucide="chevron-down"></i>
                        </button>
                    </div>
                </div>
            `;

            // Eventos en tarjetas
            card.querySelector(".play-card-btn").onclick = (e) => {
                e.stopPropagation();
                playVideo(video);
            };

            card.querySelector(".fav-card-btn").onclick = (e) => {
                e.stopPropagation();
                toggleFavorite(video.id);
            };

            card.querySelector(".info-card-btn").onclick = (e) => {
                e.stopPropagation();
                openDetailsModal(video);
            };

            card.onclick = () => openDetailsModal(video);

            rowInner.appendChild(card);
        });

        // Crear iconos Lucide solo para esta fila (más rápido)
        lucide.createIcons({
            attrs: {
                class: 'lucide'
            },
            nameAttr: 'data-lucide',
            node: rowInner
        });
    };

    // Lazy load mediante IntersectionObserver
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    renderCards();
                    observer.unobserve(row);
                }
            });
        }, {
            rootMargin: "300px 0px" // Carga las tarjetas 300px antes de entrar al viewport
        });
        observer.observe(row);
    } else {
        // Fallback para navegadores antiguos sin soporte de IntersectionObserver
        renderCards();
    }

    // Control deslizador
    btnLeft.onclick = () => {
        rowInner.scrollLeft -= 500;
    };
    btnRight.onclick = () => {
        rowInner.scrollLeft += 500;
    };

    rowContainer.appendChild(btnLeft);
    rowContainer.appendChild(rowInner);
    rowContainer.appendChild(btnRight);

    row.innerHTML = titleHTML;
    row.appendChild(rowContainer);

    mainContent.appendChild(row);
}

function toggleFavorite(videoId) {
    if (!activeProfile) return;

    const favIndex = activeProfile.favorites.indexOf(videoId);
    if (favIndex !== -1) {
        // Quitar
        activeProfile.favorites.splice(favIndex, 1);
    } else {
        // Añadir
        activeProfile.favorites.push(videoId);
    }

    saveProfiles();
    renderVideoRows();
    
    // Si el modal de detalles está abierto para este video, refrescar su botón
    if (!videoDetailsModal.classList.contains("hidden") && currentActiveVideo && currentActiveVideo.id === videoId) {
        updateDetailsFavoriteBtn(videoId);
    }
}

function updateDetailsFavoriteBtn(videoId) {
    const isFav = activeProfile.favorites.includes(videoId);
    if (isFav) {
        detailsFavoriteBtn.innerHTML = `<i data-lucide="check"></i>`;
        detailsFavoriteBtn.title = "Quitar de Mi Lista";
        detailsFavoriteBtn.style.backgroundColor = "var(--primary)";
        detailsFavoriteBtn.style.borderColor = "var(--primary)";
    } else {
        detailsFavoriteBtn.innerHTML = `<i data-lucide="plus"></i>`;
        detailsFavoriteBtn.title = "Añadir a Mi Lista";
        detailsFavoriteBtn.style.backgroundColor = "rgba(0,0,0,0.5)";
        detailsFavoriteBtn.style.borderColor = "rgba(255,255,255,0.5)";
    }
    lucide.createIcons({
        attrs: {
            class: 'lucide'
        },
        nameAttr: 'data-lucide',
        node: detailsFavoriteBtn
    });
}

function isWatched(videoId) {
    if (!activeProfile) return false;
    activeProfile.watched = activeProfile.watched || [];
    return activeProfile.watched.includes(videoId);
}

function toggleWatched(videoId) {
    if (!activeProfile) return;
    activeProfile.watched = activeProfile.watched || [];
    
    const watchIndex = activeProfile.watched.indexOf(videoId);
    if (watchIndex !== -1) {
        // Quitar
        activeProfile.watched.splice(watchIndex, 1);
    } else {
        // Añadir
        activeProfile.watched.push(videoId);
    }
    
    saveProfiles();
    renderVideoRows();
    
    // Si el modal de detalles está abierto para este video, refrescar su botón
    if (!videoDetailsModal.classList.contains("hidden") && currentActiveVideo && currentActiveVideo.id === videoId) {
        updateDetailsWatchedBtn(videoId);
    }
}

function updateDetailsWatchedBtn(videoId) {
    const hasWatched = isWatched(videoId);
    if (hasWatched) {
        detailsWatchedBtn.innerHTML = `<i data-lucide="eye"></i>`;
        detailsWatchedBtn.title = "Visto (Marcar como no visto)";
        detailsWatchedBtn.style.backgroundColor = "#10b981"; // Verde
        detailsWatchedBtn.style.borderColor = "#10b981";
    } else {
        detailsWatchedBtn.innerHTML = `<i data-lucide="eye-off"></i>`;
        detailsWatchedBtn.title = "No Visto (Marcar como visto)";
        detailsWatchedBtn.style.backgroundColor = "rgba(0,0,0,0.5)";
        detailsWatchedBtn.style.borderColor = "rgba(255,255,255,0.5)";
    }
    lucide.createIcons({
        attrs: {
            class: 'lucide'
        },
        nameAttr: 'data-lucide',
        node: detailsWatchedBtn
    });
}

// ==========================================================================
// 8. BUSCADOR INTERACTIVO
// ==========================================================================

function getSearchSuggestions(query, results) {
    const suggestions = new Set();
    const cleanQuery = query.trim().toLowerCase();

    // 1. Agregar géneros/categorías de los resultados
    results.forEach(video => {
        const catName = GENDER_NAMES[video.category] || video.category;
        if (catName && catName.toLowerCase() !== cleanQuery) {
            suggestions.add(catName);
        }
        if (video.author && video.author.toLowerCase() !== cleanQuery) {
            suggestions.add(video.author);
        }
    });

    // 2. Agregar títulos de películas que coinciden (hasta 3)
    results.slice(0, 3).forEach(video => {
        if (video.title.toLowerCase() !== cleanQuery) {
            suggestions.add(video.title);
        }
    });

    // 3. Agregar tags de los videos que coinciden
    results.forEach(video => {
        if (video.tags) {
            video.tags.split(",").map(t => t.trim()).forEach(tag => {
                if (tag && tag.toLowerCase() !== cleanQuery && tag.length < 20) {
                    const capitalizedTag = tag.charAt(0).toUpperCase() + tag.slice(1);
                    suggestions.add(capitalizedTag);
                }
            });
        }
    });

    let suggestionList = Array.from(suggestions);
    suggestionList = suggestionList.filter(s => s.toLowerCase().trim() !== cleanQuery && s.length > 2);

    // Si hay pocas sugerencias, rellenamos con títulos de catálogo generales al azar
    if (suggestionList.length < 5) {
        const allVideos = getAllVideos();
        const shuffled = [...allVideos].sort(() => 0.5 - Math.random());
        for (let v of shuffled) {
            if (suggestionList.length >= 8) break;
            if (v.title.toLowerCase() !== cleanQuery && !suggestionList.includes(v.title)) {
                suggestionList.push(v.title);
            }
        }
    }

    return suggestionList.slice(0, 10);
}

function createSearchCard(video) {
    const card = document.createElement("div");
    card.className = "video-card";

    // Poster
    let posterHTML = "";
    if (video.poster) {
        posterHTML = `<img src="${video.poster}" class="card-poster" alt="${video.title}" loading="lazy" decoding="async">`;
    } else {
        posterHTML = `
            <div class="card-gradient-bg" style="background: linear-gradient(135deg, ${getRandomHexColor()}, #1e293b)">
                <span>${video.title}</span>
            </div>
        `;
    }

    const isFav = activeProfile.favorites.includes(video.id);

    card.innerHTML = `
        ${posterHTML}
        <div class="card-overlay">
            <div class="card-title">${video.title}</div>
            <div class="card-meta">
                <span class="match">${video.match || 90}% Coincidencia</span>
                <span>${video.year}</span>
                <span>${video.duration || ''}</span>
            </div>
            <div class="card-controls">
                <button class="card-ctrl-btn play-card-btn" title="Reproducir Tráiler">
                    <i data-lucide="play"></i>
                </button>
                <button class="card-ctrl-btn fav-card-btn ${isFav ? 'active-favorite' : ''}" title="${isFav ? 'Quitar de Mi Lista' : 'Añadir a Mi Lista'}">
                    <i data-lucide="${isFav ? 'check' : 'plus'}"></i>
                </button>
                <button class="card-ctrl-btn info-card-btn" title="Más Información">
                    <i data-lucide="chevron-down"></i>
                </button>
            </div>
        </div>
    `;

    // Asignar eventos
    card.querySelector(".play-card-btn").onclick = (e) => {
        e.stopPropagation();
        playVideo(video);
    };

    card.querySelector(".fav-card-btn").onclick = (e) => {
        e.stopPropagation();
        toggleFavorite(video.id);
        performSearch();
    };

    card.querySelector(".info-card-btn").onclick = (e) => {
        e.stopPropagation();
        openDetailsModal(video);
    };

    card.onclick = () => openDetailsModal(video);

    return card;
}

// Función global en window para seleccionar una sugerencia
window.selectSearchSuggestion = function(queryText) {
    searchInput.value = queryText;
    if (clearSearchBtn) {
        clearSearchBtn.classList.remove("hidden");
    }
    const box = document.getElementById("search-box");
    if (box && !box.classList.contains("active")) {
        box.classList.add("active");
        searchInput.focus();
    }
    performSearch();
};

function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (query === "") {
        heroBanner.classList.remove("hidden");
        const channelsSection = document.querySelector(".channels-section");
        if (channelsSection) {
            channelsSection.classList.remove("hidden");
        }
        renderVideoRows();
        return;
    }

    // Ocultar banner principal y sección de canales durante la búsqueda
    heroBanner.classList.add("hidden");
    const channelsSection = document.querySelector(".channels-section");
    if (channelsSection) {
        channelsSection.classList.add("hidden");
    }

    const allVideos = getAllVideos();
    const results = allVideos.filter(video => {
        const catName = GENDER_NAMES[video.category] || video.category;
        return (
            video.title.toLowerCase().includes(query) ||
            video.description.toLowerCase().includes(query) ||
            video.people.toLowerCase().includes(query) ||
            video.tags.toLowerCase().includes(query) ||
            catName.toLowerCase().includes(query) ||
            (video.author && video.author.toLowerCase().includes(query))
        );
    });

    mainContent.innerHTML = "";

    // Contenedor principal de los resultados de búsqueda
    const searchContainer = document.createElement("div");
    searchContainer.className = "search-results-container";

    // 1. Barra de exploración/sugerencias
    const suggestions = getSearchSuggestions(query, results);
    if (suggestions.length > 0) {
        const exploreBar = document.createElement("div");
        exploreBar.className = "search-explore-bar";
        
        let linksHTML = `<span class="search-explore-label">Más contenido para explorar:</span>`;
        suggestions.forEach((suggestion, index) => {
            const escaped = suggestion.replace(/'/g, "\\'");
            linksHTML += `<a class="search-explore-link" onclick="window.selectSearchSuggestion('${escaped}')">${suggestion}</a>`;
            if (index < suggestions.length - 1) {
                linksHTML += `<span class="search-explore-separator">|</span>`;
            }
        });
        exploreBar.innerHTML = linksHTML;
        searchContainer.appendChild(exploreBar);
    }

    // 2. Grid de resultados de búsqueda o recomendaciones en caso de no haber coincidencias
    if (results.length === 0) {
        const emptyMessage = document.createElement("div");
        emptyMessage.className = "row-empty-message";
        emptyMessage.style.textAlign = "center";
        emptyMessage.style.padding = "2rem 0";
        emptyMessage.innerHTML = `
            <i data-lucide="frown" style="width: 48px; height: 48px; margin-bottom: 1rem; display: block; margin-left: auto; margin-right: auto; color: var(--text-muted);"></i>
            No encontramos películas o series que coincidan con "${searchInput.value}".
            <div style="font-size: 0.95rem; margin-top: 1rem; color: var(--text-muted);">Tal vez te interese ver algunas de nuestras recomendaciones:</div>
        `;
        searchContainer.appendChild(emptyMessage);

        // Mostrar videos recomendados de relleno en grid
        const recVideos = getRecommendations();
        if (recVideos.length > 0) {
            const grid = document.createElement("div");
            grid.className = "search-results-grid";
            recVideos.forEach(video => {
                const card = createSearchCard(video);
                grid.appendChild(card);
            });
            searchContainer.appendChild(grid);
        }
    } else {
        const grid = document.createElement("div");
        grid.className = "search-results-grid";
        results.forEach(video => {
            const card = createSearchCard(video);
            grid.appendChild(card);
        });
        searchContainer.appendChild(grid);
    }

    mainContent.appendChild(searchContainer);
    lucide.createIcons();
}


// ==========================================================================
// 9. MODALES: DETALLES, AGREGAR PELÍCULAS
// ==========================================================================

function getEpisodeLocation(series, episodeId) {
    if (!series || !series.seasons) return { seasonIndex: 0, episodeIndex: 0 };
    for (let s = 0; s < series.seasons.length; s++) {
        const season = series.seasons[s];
        for (let e = 0; e < season.episodes.length; e++) {
            if (season.episodes[e].id === episodeId) {
                return { seasonIndex: s, episodeIndex: e };
            }
        }
    }
    return { seasonIndex: 0, episodeIndex: 0 };
}

function openDetailsModal(video, openInEpisodesMode = false, highlightEpisodeId = null) {
    currentActiveVideo = video;
    videoDetailsModal.classList.remove("episodes-only-mode");
    
    // Configurar imagen de fondo en el modal
    if (video.poster) {
        detailsHero.style.backgroundImage = `url('${video.poster}')`;
    } else {
        detailsHero.style.backgroundImage = 'none';
        detailsHero.style.backgroundColor = '#18181b';
    }

    detailsTitle.innerText = video.title;
    detailsYear.innerText = video.year;
    detailsDuration.innerText = video.duration;
    detailsCategory.innerText = GENDER_NAMES[video.category] || video.category;
    detailsDescription.innerText = video.description;
    detailsAuthor.innerText = video.author || "Desconocido";
    detailsPeople.innerText = video.people || "No especificado";
    detailsTags.innerText = video.tags || "Ninguna";
    detailsMatch.innerText = `${video.match || 90}% de coincidencia`;

    // Configurar botón favorito y visto
    updateDetailsFavoriteBtn(video.id);
    updateDetailsWatchedBtn(video.id);

    // Botones de acción del modal
    detailsPlayBtn.onclick = () => {
        closeDetailsModal();
        playVideo(video);
    };

    if (video.type === "series") {
        detailsEpisodesBtn.classList.remove("hidden");
        detailsEpisodesBtn.onclick = () => {
            videoDetailsModal.classList.add("episodes-only-mode");
            const wrapper = document.querySelector(".modal-content-wrapper");
            if (wrapper) wrapper.scrollTop = 0;
            const selector = document.getElementById("season-selector");
            if (selector) selector.focus();
        };
        if (openInEpisodesMode) {
            videoDetailsModal.classList.add("episodes-only-mode");
            setTimeout(() => {
                const wrapper = document.querySelector(".modal-content-wrapper");
                if (wrapper) wrapper.scrollTop = 0;
                const selector = document.getElementById("season-selector");
                if (selector) selector.focus();
            }, 50);
        }
    } else {
        detailsEpisodesBtn.classList.add("hidden");
    }

    detailsBackToInfoBtn.onclick = () => {
        videoDetailsModal.classList.remove("episodes-only-mode");
        detailsEpisodesBtn.focus();
    };

    detailsFavoriteBtn.onclick = () => {
        toggleFavorite(video.id);
    };

    detailsWatchedBtn.onclick = () => {
        toggleWatched(video.id);
    };

function checkMasterPassword() {
    if (typeof window.isSupabaseAdmin === "function" && window.isSupabaseAdmin()) {
        return true;
    }
    alert("Acceso restringido: solo los usuarios administradores de Supabase pueden realizar esta acción.");
    return false;
}

    // Botón eliminar (sólo visible para películas agregadas por el usuario)
    const isCustom = customVideos.some(v => v.id === video.id);
    if (isCustom) {
        detailsDeleteBtn.style.display = "flex";
        detailsEditBtn.style.display = "flex";
        
        detailsDeleteBtn.onclick = () => {
            if (!checkMasterPassword("Introduce la contraseña maestra para eliminar este contenido:")) return;
            if (confirm(`¿Estás seguro de que deseas eliminar "${video.title}" de tu videoteca?`)) {
                deleteVideo(video.id);
            }
        };

        detailsEditBtn.onclick = () => {
            if (!checkMasterPassword("Introduce la contraseña maestra para editar este contenido:")) return;

            editingVideoId = video.id;
            closeDetailsModal();

            // Rellenar formulario con los datos actuales del video
            document.getElementById("video-title").value = video.title;
            document.getElementById("video-type").value = video.type;
            document.getElementById("video-category").value = video.category;
            document.getElementById("video-platform").value = video.platform || "movieflix";
            document.getElementById("video-year").value = video.year;
            document.getElementById("video-duration").value = video.duration;
            document.getElementById("video-author").value = video.author || "";
            document.getElementById("video-people").value = video.people || "";
            document.getElementById("video-tags").value = video.tags || "";
            document.getElementById("video-description").value = video.description || "";

            // Toggle de secciones de formulario según el tipo
            if (video.type === "series") {
                formMovieVideoSection.classList.add("hidden");
                formSeriesEpisodesSection.classList.remove("hidden");
                // Copia profunda de las temporadas para editar en memoria temporal
                formSeasons = JSON.parse(JSON.stringify(video.seasons || []));
                renderFormSeasons();
            } else {
                formMovieVideoSection.classList.remove("hidden");
                formSeriesEpisodesSection.classList.add("hidden");
                
                // Rellenar origen de video
                document.getElementById("tab-video-url").click();
                if (video.isLocalFile) {
                    document.getElementById("video-url").value = `[Mantener archivo local: ${video.fileName}]`;
                } else {
                    document.getElementById("video-url").value = video.url;
                }
            }

            // Rellenar póster
            document.getElementById("tab-poster-url").click();
            if (video.poster && video.poster.startsWith("data:image")) {
                document.getElementById("video-poster").value = "[Mantener póster cargado]";
            } else {
                document.getElementById("video-poster").value = video.poster || "";
            }

            // Cambiar título del modal
            document.querySelector(".form-modal-title").innerText = `Editar "${video.title}"`;
            
            // Abrir modal de añadir/editar
            addVideoModal.classList.remove("hidden");
            document.body.style.overflow = "hidden";
        };
    } else {
        detailsDeleteBtn.style.display = "none";
        detailsEditBtn.style.display = "none";
    }

    // Configurar temporadas si es serie
    let defaultSeasonIndex = 0;
    if (highlightEpisodeId) {
        const location = getEpisodeLocation(video, highlightEpisodeId);
        defaultSeasonIndex = location.seasonIndex;
    }
    setupSeasonDropdown(video, defaultSeasonIndex, highlightEpisodeId);

    // Renderizar similares
    renderSimilarVideos(video);

    videoDetailsModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeDetailsModal() {
    videoDetailsModal.classList.add("hidden");
    document.body.style.overflow = "auto";
}

function renderSimilarVideos(currentVideo) {
    similarGrid.innerHTML = "";
    const allVideos = getAllVideos();

    // Filtrar videos de la misma categoría, excluyendo el actual
    const similar = allVideos
        .filter(v => v.category === currentVideo.category && v.id !== currentVideo.id)
        .slice(0, 4);

    if (similar.length === 0) {
        similarGrid.innerHTML = `<p style="grid-column: 1/-1; color: var(--text-muted); font-size:0.85rem;">No hay más películas del género ${GENDER_NAMES[currentVideo.category] || currentVideo.category}.</p>`;
        return;
    }

    similar.forEach(video => {
        const card = document.createElement("div");
        card.className = "similar-card";
        
        let posterHTML = "";
        if (video.poster) {
            posterHTML = `<img src="${video.poster}" class="similar-poster" alt="${video.title}" loading="lazy" decoding="async">`;
        } else {
            posterHTML = `
                <div class="card-gradient-bg" style="background: linear-gradient(135deg, ${getRandomHexColor()}, #1e293b); height: 100%;">
                    <span style="font-size:0.8rem; padding:0.5rem;">${video.title}</span>
                </div>
            `;
        }

        card.innerHTML = `
            <div class="similar-poster-container">
                ${posterHTML}
                <div class="similar-play-badge">
                    <i data-lucide="play" style="width: 16px; height: 16px; fill: white;"></i>
                </div>
            </div>
            <div class="similar-info">
                <div class="similar-meta-row">
                    <span class="match-badge">${video.match || 90}% coincidencia</span>
                    <span>${video.year}</span>
                </div>
                <div style="font-size:0.85rem; font-weight:600; margin-bottom: 0.2rem;" class="card-title">${video.title}</div>
                <p class="similar-desc">${video.description}</p>
            </div>
        `;

        card.onclick = () => {
            openDetailsModal(video);
        };

        similarGrid.appendChild(card);
    });

    lucide.createIcons();
}

function openAddVideoModal() {
    addVideoForm.reset();
    
    // Inicializar estados de series por defecto
    formSeasons = [];
    if (videoTypeSelect) {
        videoTypeSelect.value = "movie";
    }
    if (formMovieVideoSection) {
        formMovieVideoSection.classList.remove("hidden");
    }
    if (formSeriesEpisodesSection) {
        formSeriesEpisodesSection.classList.add("hidden");
    }

    if (cuevanaAutofillUrl) cuevanaAutofillUrl.value = "";
    if (videoServersHelper) videoServersHelper.classList.add("hidden");
    if (videoServersSelect) videoServersSelect.innerHTML = "";

    // Resetear título del modal
    const formTitleEl = document.querySelector(".form-modal-title");
    if (formTitleEl) {
        formTitleEl.innerText = "Añadir Nueva Película al Catálogo";
    }

    addVideoModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
}

function closeAddVideoModal() {
    addVideoModal.classList.add("hidden");
    document.body.style.overflow = "auto";
}

// Función para redimensionar y comprimir imágenes locales para no exceder LocalStorage (5MB)
function compressImage(file, callback) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement("canvas");
            let width = img.width;
            let height = img.height;
            
            // Redimensionar si excede 800px
            const maxDim = 800;
            if (width > maxDim || height > maxDim) {
                if (width > height) {
                    height = (maxDim / width) * height;
                    width = maxDim;
                } else {
                    width = (maxDim / height) * width;
                    height = maxDim;
                }
            }
            
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, width, height);
            
            // Comprimir como JPEG al 60%
            const dataUrl = canvas.toDataURL("image/jpeg", 0.6);
            callback(dataUrl);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// ==========================================================================
// SECCIONES DE TEMPORADAS Y EPISODIOS (SERIES)
// ==========================================================================

function renderFormSeasons() {
    const container = document.getElementById("seasons-container");
    if (!container) return;
    container.innerHTML = "";

    formSeasons.forEach((season, sIndex) => {
        const seasonBox = document.createElement("div");
        seasonBox.className = "form-season-box";
        seasonBox.innerHTML = `
            <div class="form-season-header">
                <input type="text" class="form-season-title-input" value="${season.name}" placeholder="Ej. Temporada 1" data-sindex="${sIndex}">
                <button type="button" class="btn-icon-danger btn-remove-season" data-sindex="${sIndex}" title="Eliminar Temporada">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
            <div class="form-episodes-list" id="form-episodes-list-${sIndex}">
                <!-- Episodios aquí -->
            </div>
            <button type="button" class="btn-add-episode" data-sindex="${sIndex}">
                <i data-lucide="plus"></i> Añadir Capítulo
            </button>
        `;

        const episodesListElement = seasonBox.querySelector(`#form-episodes-list-${sIndex}`);
        season.episodes.forEach((episode, eIndex) => {
            const episodeRow = document.createElement("div");
            episodeRow.className = "form-episode-row";
            
            if (!episode.id) {
                episode.id = "ep_" + Date.now() + "_" + Math.floor(Math.random() * 100000);
            }

            episodeRow.innerHTML = `
                <div class="form-episode-main-inputs">
                    <input type="text" class="episode-title-input" placeholder="Capítulo (ej. Cap. 1: El comienzo)" value="${episode.name}" data-sindex="${sIndex}" data-eindex="${eIndex}" required>
                    <input type="text" class="episode-duration-input" placeholder="Ej. 15 min" value="${episode.duration || ''}" data-sindex="${sIndex}" data-eindex="${eIndex}" required>
                    <input type="text" class="episode-url-input" placeholder="Ruta del video / URL" value="${episode.isLocalFile ? '[Archivo Local] ' + episode.fileName : episode.url}" data-sindex="${sIndex}" data-eindex="${eIndex}" ${episode.isLocalFile ? 'readonly' : ''} required>
                    
                    <label class="episode-file-label" title="Seleccionar archivo local">
                        <i data-lucide="upload-cloud"></i>
                        <input type="file" class="episode-file-input hidden" accept="video/*" data-sindex="${sIndex}" data-eindex="${eIndex}">
                    </label>
                    
                    <button type="button" class="btn-icon-danger btn-remove-episode" data-sindex="${sIndex}" data-eindex="${eIndex}" title="Eliminar Capítulo">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            `;

            // Vincular el cargador de archivos del capítulo
            const fileInput = episodeRow.querySelector(".episode-file-input");
            fileInput.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    episode.isLocalFile = true;
                    episode.fileName = file.name;
                    episode.file = file;
                    const blobUrl = URL.createObjectURL(file);
                    episode.url = blobUrl;
                    renderFormSeasons();
                }
            };

            episodesListElement.appendChild(episodeRow);
        });

        container.appendChild(seasonBox);
    });

    // Registrar cambios en los inputs para guardarlos en memoria
    container.querySelectorAll(".form-season-title-input").forEach(input => {
        input.oninput = (e) => {
            const sIndex = parseInt(e.target.dataset.sindex);
            formSeasons[sIndex].name = e.target.value;
        };
    });

    container.querySelectorAll(".episode-title-input").forEach(input => {
        input.oninput = (e) => {
            const sIndex = parseInt(e.target.dataset.sindex);
            const eIndex = parseInt(e.target.dataset.eindex);
            formSeasons[sIndex].episodes[eIndex].name = e.target.value;
        };
    });

    container.querySelectorAll(".episode-duration-input").forEach(input => {
        input.oninput = (e) => {
            const sIndex = parseInt(e.target.dataset.sindex);
            const eIndex = parseInt(e.target.dataset.eindex);
            formSeasons[sIndex].episodes[eIndex].duration = e.target.value;
        };
    });

    container.querySelectorAll(".episode-url-input").forEach(input => {
        input.oninput = (e) => {
            if (input.readOnly) return;
            const sIndex = parseInt(e.target.dataset.sindex);
            const eIndex = parseInt(e.target.dataset.eindex);
            formSeasons[sIndex].episodes[eIndex].url = e.target.value;
            formSeasons[sIndex].episodes[eIndex].isLocalFile = false;
            formSeasons[sIndex].episodes[eIndex].fileName = "";
        };
    });

    // Botones de eliminación y adición
    container.querySelectorAll(".btn-remove-season").forEach(btn => {
        btn.onclick = (e) => {
            const sIndex = parseInt(btn.dataset.sindex);
            formSeasons.splice(sIndex, 1);
            renderFormSeasons();
        };
    });

    container.querySelectorAll(".btn-remove-episode").forEach(btn => {
        btn.onclick = (e) => {
            const sIndex = parseInt(btn.dataset.sindex);
            const eIndex = parseInt(btn.dataset.eindex);
            
            if (formSeasons[sIndex].episodes.length <= 1) {
                alert("Una temporada debe tener al menos un capítulo.");
                return;
            }
            
            formSeasons[sIndex].episodes.splice(eIndex, 1);
            renderFormSeasons();
        };
    });

    container.querySelectorAll(".btn-add-episode").forEach(btn => {
        btn.onclick = (e) => {
            const sIndex = parseInt(btn.dataset.sindex);
            formSeasons[sIndex].episodes.push({
                id: "ep_" + Date.now() + "_" + Math.floor(Math.random() * 100000),
                name: "Capítulo " + (formSeasons[sIndex].episodes.length + 1),
                duration: "",
                url: "",
                isLocalFile: false,
                fileName: ""
            });
            renderFormSeasons();
        };
    });

    lucide.createIcons();
}

function setupSeasonDropdown(video, defaultSeasonIndex = 0, highlightEpisodeId = null) {
    if (!seasonSelector || !modalSeriesEpisodesSection) return;
    
    if (video.type === "series" && video.seasons && video.seasons.length > 0) {
        modalSeriesEpisodesSection.classList.remove("hidden");
        seasonSelector.innerHTML = "";
        
        video.seasons.forEach((season, index) => {
            const option = document.createElement("option");
            option.value = index;
            option.innerText = season.name;
            if (index === defaultSeasonIndex) {
                option.selected = true;
            }
            seasonSelector.appendChild(option);
        });
        
        seasonSelector.onchange = () => {
            const selectedIndex = parseInt(seasonSelector.value);
            renderEpisodesList(video, selectedIndex);
        };
        
        renderEpisodesList(video, defaultSeasonIndex, highlightEpisodeId);
    } else {
        modalSeriesEpisodesSection.classList.add("hidden");
    }
}

function renderEpisodesList(video, seasonIndex, highlightEpisodeId = null) {
    if (!episodesList) return;
    episodesList.innerHTML = "";
    
    const season = video.seasons[seasonIndex];
    if (!season || !season.episodes) return;
    
    season.episodes.forEach((episode, index) => {
        const row = document.createElement("div");
        row.className = "episode-row";
        if (highlightEpisodeId && episode.id === highlightEpisodeId) {
            row.classList.add("active-highlight");
        }
        row.tabIndex = 0; // Hacer enfocable por teclado/control remoto
        const isEpWatched = isWatched(episode.id);
        row.innerHTML = `
            <span class="episode-number">${index + 1}</span>
            <div class="episode-play-icon" title="Reproducir capítulo">
                <i data-lucide="play"></i>
            </div>
            <div class="episode-info">
                <span class="episode-title">${episode.name}</span>
                <span class="episode-duration">${episode.duration || (episode.isLocalFile ? 'Archivo Local' : 'Enlace Web')}</span>
            </div>
            <button class="episode-watched-btn ${isEpWatched ? 'watched' : ''}" title="${isEpWatched ? 'Marcar como no visto' : 'Marcar como visto'}">
                <i data-lucide="${isEpWatched ? 'eye' : 'eye-off'}"></i>
            </button>
        `;
        
        const watchBtn = row.querySelector(".episode-watched-btn");
        if (watchBtn) {
            watchBtn.onclick = (e) => {
                e.stopPropagation(); // Evitar reproducir al hacer click
                toggleWatched(episode.id);
                renderEpisodesList(video, seasonIndex, highlightEpisodeId);
            };
        }

        row.onclick = () => {
            closeDetailsModal();
            
            // Construir un pseudo-video reproducible
            const playableEpisode = {
                id: episode.id,
                title: episode.name,
                url: episode.isLocalFile ? (sessionVideoBlobs[episode.id] || "") : episode.url,
                isLocalFile: episode.isLocalFile,
                fileName: episode.fileName,
                author: video.author,
                category: video.category,
                seriesTitle: video.title,
                seriesId: video.id
            };
            playVideo(playableEpisode);
        };
        
        row.onkeydown = (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                row.click();
            }
        };
        
        row.onfocus = () => {
            row.scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
        
        episodesList.appendChild(row);
        
        if (highlightEpisodeId && episode.id === highlightEpisodeId) {
            setTimeout(() => {
                row.focus();
                row.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 100);
        }
    });
    
    lucide.createIcons();
}

async function handleCuevanaAutofill() {
    const url = cuevanaAutofillUrl.value.trim();
    if (!url) {
        alert("Por favor introduce una URL válida de Cuevana.");
        return;
    }

    const startEpVal = document.getElementById("cuevana-start-ep") ? document.getElementById("cuevana-start-ep").value.trim() : "";
    const endEpVal = document.getElementById("cuevana-end-ep") ? document.getElementById("cuevana-end-ep").value.trim() : "";

    btnCuevanaAutofill.disabled = true;
    btnCuevanaAutofill.innerHTML = `<i data-lucide="loader" class="spin"></i> Cargando...`;
    lucide.createIcons();

    try {
        let apiUrl = `/api/scrape-cuevana?url=${encodeURIComponent(url)}`;
        if (startEpVal) apiUrl += `&start=${encodeURIComponent(startEpVal)}`;
        if (endEpVal) apiUrl += `&end=${encodeURIComponent(endEpVal)}`;

        const response = await fetch(apiUrl);
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.message || "Error al conectar con el rascador del servidor.");
        }

        const data = await response.json();
        
        // 1. Pre-llenar título
        const cleanTitle = data.title ? data.title.replace(/Ver\s+/i, '').replace(/Online\s*$/i, '').split(' - ')[0].trim() : '';
        document.getElementById("video-title").value = cleanTitle;

        // 2. Pre-llenar Tipo (Película o Serie)
        const isSeries = url.toLowerCase().includes("/serie/") || url.toLowerCase().includes("/temporada/") || url.toLowerCase().includes("/episodio/");
        videoTypeSelect.value = isSeries ? "series" : "movie";
        
        // Disparar evento de cambio para ocultar/mostrar secciones de series
        videoTypeSelect.dispatchEvent(new Event("change"));

        // Ocultar por defecto el helper de servidores
        videoServersHelper.classList.add("hidden");
        videoServersSelect.innerHTML = "";

        if (isSeries) {
            // Es una serie: poblar Temporadas y Episodios
            if (data.seasons && data.seasons.length > 0) {
                const newSeasons = data.seasons.map(season => {
                    return {
                        name: `Temporada ${season.seasonNumber}`,
                        episodes: (season.episodes || []).map(ep => {
                            const bestServer = ep.servers && ep.servers.length > 0 ? ep.servers[0] : null;
                            const epUrl = bestServer ? bestServer.url : '';
                            return {
                                id: "ep_" + Date.now() + "_" + Math.floor(Math.random() * 100000),
                                name: ep.name || `Capítulo ${ep.episodeNumber}`,
                                url: epUrl,
                                duration: "45 min",
                                isLocalFile: false,
                                fileName: ""
                            };
                        })
                    };
                });

                // Mezclar las nuevas temporadas con las existentes (evita borrar capítulos ya cargados)
                newSeasons.forEach(newSeason => {
                    const existingIndex = formSeasons.findIndex(s => s.name.toLowerCase() === newSeason.name.toLowerCase());
                    if (existingIndex !== -1) {
                        // Mezclar los episodios individualmente en lugar de sobrescribir toda la temporada
                        const existingEpisodes = formSeasons[existingIndex].episodes || [];
                        newSeason.episodes.forEach(newEp => {
                            const cleanNewName = newEp.name.trim().toLowerCase();
                            const epIdx = existingEpisodes.findIndex(e => e.name.trim().toLowerCase() === cleanNewName);
                            if (epIdx !== -1) {
                                // Sobrescribir episodio existente con la nueva información/links
                                existingEpisodes[epIdx] = newEp;
                            } else {
                                // Agregar nuevo episodio
                                existingEpisodes.push(newEp);
                            }
                        });

                        // Ordenar capítulos numéricamente dentro de la temporada
                        existingEpisodes.sort((a, b) => {
                            const numA = parseInt(a.name.match(/\d+/) || 0);
                            const numB = parseInt(b.name.match(/\d+/) || 0);
                            return numA - numB;
                        });

                        formSeasons[existingIndex].episodes = existingEpisodes;
                    } else {
                        formSeasons.push(newSeason);
                    }
                });

                // Ordenar temporadas numéricamente (Temporada 1, Temporada 2, etc.)
                formSeasons.sort((a, b) => {
                    const numA = parseInt(a.name.match(/\d+/) || 0);
                    const numB = parseInt(b.name.match(/\d+/) || 0);
                    return numA - numB;
                });

                renderFormSeasons();
            } else {
                alert("No se pudieron extraer temporadas de esta serie.");
            }
        } else {
            // Es una película: poblar URL de video
            if (data.servers && data.servers.length > 0) {
                // Pre-llenar el primer servidor
                const firstServer = data.servers[0];
                document.getElementById("video-url").value = firstServer.url;

                // Cargar otros servidores en el dropdown de ayuda
                videoServersSelect.innerHTML = "";
                data.servers.forEach(server => {
                    const opt = document.createElement("option");
                    opt.value = server.url;
                    opt.innerText = server.name || "Servidor";
                    videoServersSelect.appendChild(opt);
                });

                // Mostrar el selector de servidores alternativos
                videoServersHelper.classList.remove("hidden");

                // Configurar el evento de cambio
                videoServersSelect.onchange = (e) => {
                    document.getElementById("video-url").value = e.target.value;
                };
            } else {
                alert("No se encontraron servidores de reproducción para esta película.");
            }
        }

        // Limpiar input de Cuevana y rango
        cuevanaAutofillUrl.value = "";
        if (document.getElementById("cuevana-start-ep")) document.getElementById("cuevana-start-ep").value = "";
        if (document.getElementById("cuevana-end-ep")) document.getElementById("cuevana-end-ep").value = "";
        alert("¡Campos autocompletados exitosamente! Por favor, verifica y rellena los campos restantes (Año, Duración, Póster, etc.) antes de guardar.");

    } catch (err) {
        alert("Error al autocompletar: " + err.message);
    } finally {
        btnCuevanaAutofill.disabled = false;
        btnCuevanaAutofill.innerHTML = `<i data-lucide="sparkles"></i> Autocompletar`;
        lucide.createIcons();
    }
}

function handleAddVideoSubmit(e) {
    e.preventDefault();

    const title = document.getElementById("video-title").value.trim();
    const type = document.getElementById("video-type").value; // Leer tipo (película o serie)
    const category = document.getElementById("video-category").value;
    const year = parseInt(document.getElementById("video-year").value);
    const duration = document.getElementById("video-duration").value.trim();
    const author = document.getElementById("video-author").value.trim() || null; // Director
    const people = document.getElementById("video-people").value.trim() || ""; // Reparto
    const tags = document.getElementById("video-tags").value.trim() || "";
    const description = document.getElementById("video-description").value.trim(); // Sinopsis

    if (!title || !category || !year || !duration || !description) return;

    // Buscar video original en caso de edición
    let originalVideo = null;
    if (editingVideoId) {
        originalVideo = customVideos.find(v => v.id === editingVideoId);
    }

    // Determinar origen del video (solo para películas)
    let url = "";
    let isLocalFile = false;
    let fileName = "";
    
    if (type !== "series") {
        const videoUrlInputVal = document.getElementById("video-url").value.trim();
        
        // Comprobar si se mantiene el archivo local previo sin cambios
        if (editingVideoId && originalVideo && videoUrlInputVal.startsWith("[Mantener archivo local:")) {
            isLocalFile = originalVideo.isLocalFile;
            fileName = originalVideo.fileName;
            url = sessionVideoBlobs[editingVideoId] || originalVideo.url;
        } else {
            const tabVideoFileActive = document.getElementById("tab-video-file").classList.contains("active");
            if (tabVideoFileActive) {
                const fileInput = document.getElementById("video-file-input");
                const file = fileInput.files[0];
                if (!file) {
                    alert("Por favor selecciona un archivo de video local.");
                    return;
                }
                isLocalFile = true;
                fileName = file.name;
                // Crear blob temporal para esta sesión
                const blobUrl = URL.createObjectURL(file);
                url = blobUrl;
            } else {
                url = normalizeVideoUrl(videoUrlInputVal);
                if (!url) {
                    alert("Por favor introduce un enlace o ruta de video.");
                    return;
                }
            }
        }
    } else {
        // Validar que haya temporadas y capítulos en formSeasons
        if (formSeasons.length === 0) {
            alert("Por favor añade al menos una temporada.");
            return;
        }
        for (let season of formSeasons) {
            if (!season.name.trim()) {
                alert("Por favor completa los nombres de todas las temporadas.");
                return;
            }
            if (season.episodes.length === 0) {
                alert(`La temporada "${season.name}" debe tener al menos un capítulo.`);
                return;
            }
            for (let ep of season.episodes) {
                if (!ep.name.trim()) {
                    alert("Por favor completa los nombres de todos los capítulos.");
                    return;
                }
                if (!ep.duration.trim()) {
                    alert(`Por favor especifica la duración para el capítulo "${ep.name}".`);
                    return;
                }
                if (!ep.url) {
                    alert(`Por favor especifica el video o archivo para el capítulo "${ep.name}".`);
                    return;
                }
            }
        }
    }

    const newVideoId = editingVideoId || ("cust_" + Date.now());

    // Determinar origen del póster (imagen)
    const tabPosterFileActive = document.getElementById("tab-poster-file").classList.contains("active");
    
    const saveMovie = (posterData) => {
        let finalPoster = posterData;
        
        // Conservar póster previo si se seleccionó la opción de mantener
        if (editingVideoId && originalVideo && document.getElementById("video-poster").value === "[Mantener póster cargado]") {
            finalPoster = originalVideo.poster;
        }

        let savedSeasons = [];
        if (type === "series") {
            savedSeasons = formSeasons.map(season => {
                return {
                    name: season.name,
                    episodes: season.episodes.map(ep => {
                        const epId = ep.id || ("ep_" + Date.now() + "_" + Math.floor(Math.random() * 10000));
                        
                        let finalUrl = ep.url;
                        let finalIsLocal = ep.isLocalFile;
                        let finalFileName = ep.fileName;
                        
                        // Si es archivo local y el campo de texto es el placeholder sin cambios
                        if (ep.isLocalFile && !ep.file && originalVideo && originalVideo.seasons) {
                            let origEp = null;
                            originalVideo.seasons.forEach(origS => {
                                origS.episodes.forEach(origE => {
                                    if (origE.id === epId) origEp = origE;
                                });
                            });
                            if (origEp) {
                                finalUrl = sessionVideoBlobs[epId] || origEp.url;
                                finalIsLocal = origEp.isLocalFile;
                                finalFileName = origEp.fileName;
                            }
                        } else if (ep.isLocalFile && ep.file) {
                            // Si se subió un nuevo archivo local para este episodio
                            sessionVideoBlobs[epId] = ep.url;
                        }
                        
                        return {
                            id: epId,
                            name: ep.name,
                            duration: ep.duration,
                            url: finalIsLocal ? "" : finalUrl,
                            isLocalFile: finalIsLocal,
                            fileName: finalFileName
                        };
                    })
                };
            });
        }

        const newVideo = {
            id: newVideoId,
            title,
            type, // Guardar el tipo
            category,
            platform: document.getElementById("video-platform").value,
            year,
            url: type === "series" ? "" : (isLocalFile ? "" : url),
            isLocalFile: type === "series" ? false : isLocalFile,
            fileName: type === "series" ? "" : fileName,
            poster: finalPoster,
            duration,
            author,
            people,
            tags,
            description,
            seasons: type === "series" ? savedSeasons : null,
            match: originalVideo ? originalVideo.match : (Math.floor(Math.random() * 15) + 85)
        };

        // Si es local y estamos reproduciendo inmediatamente, guardar la referencia temporal
        if (type !== "series" && isLocalFile) {
            sessionVideoBlobs[newVideoId] = url; // guardar blobUrl
        }

        if (editingVideoId) {
            const index = customVideos.findIndex(v => v.id === editingVideoId);
            if (index !== -1) {
                customVideos[index] = newVideo;
            }
            editingVideoId = null; // Resetear bandera de edición
        } else {
            customVideos.push(newVideo);
        }

        saveCustomVideos();
        if (typeof window.upsertCatalogVideoToSupabase === "function") {
            window.upsertCatalogVideoToSupabase(newVideo);
        }
        closeAddVideoModal();
        renderVideoRows();
        setupHeroBanner();
    };

    if (tabPosterFileActive) {
        const fileInput = document.getElementById("poster-file-input");
        const file = fileInput.files[0];
        if (file) {
            compressImage(file, (compressedBase64) => {
                saveMovie(compressedBase64);
            });
        } else {
            saveMovie(null); // Sin póster
        }
    } else {
        const posterUrl = document.getElementById("video-poster").value.trim() || null;
        saveMovie(posterUrl);
    }
}

function deleteVideo(videoId) {
    customVideos = customVideos.filter(v => v.id !== videoId);
    saveCustomVideos();
    if (typeof window.deleteCatalogVideoFromSupabase === "function") {
        window.deleteCatalogVideoFromSupabase(videoId);
    }

    profiles.forEach(p => {
        p.favorites = p.favorites.filter(id => id !== videoId);
    });
    saveProfiles();

    closeDetailsModal();
    renderVideoRows();
    setupHeroBanner();
}

// ==========================================================================
// 10. REPRODUCTOR DE VIDEO A PANTALLA COMPLETA PERSONALIZADO
// ==========================================================================

function relinkLocalVideo(video) {
    let relinkInput = document.getElementById("relink-file-input");
    if (!relinkInput) {
        relinkInput = document.createElement("input");
        relinkInput.type = "file";
        relinkInput.id = "relink-file-input";
        relinkInput.accept = "video/*";
        relinkInput.className = "hidden";
        document.body.appendChild(relinkInput);
    }
    
    alert(`Por seguridad del navegador, selecciona el archivo original del video "${video.fileName}" para reproducirlo en esta sesión.`);
    
    relinkInput.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const blobUrl = URL.createObjectURL(file);
            sessionVideoBlobs[video.id] = blobUrl;
            video.url = blobUrl;
            playVideo(video);
        }
    };
    
    relinkInput.click();
}

function getYouTubeId(url) {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

function getGoogleDriveEmbedUrl(url) {
    if (!url) return null;
    
    // Formato estándar de compartir: /file/d/[ID]/view o /file/d/[ID]/preview
    const driveRegex = /\/file\/d\/([a-zA-Z0-9_-]+)/;
    const match = url.match(driveRegex);
    if (match && match[1]) {
        return `https://drive.google.com/file/d/${match[1]}/preview`;
    }
    
    // Formato alternativo de API de descarga: ?id=[ID]
    const idRegex = /[?&]id=([a-zA-Z0-9_-]+)/;
    const idMatch = url.match(idRegex);
    if (url.includes("drive.google.com") && idMatch && idMatch[1]) {
        return `https://drive.google.com/file/d/${idMatch[1]}/preview`;
    }
    
    return null;
}

function normalizeVideoUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return "";
    const trimmed = rawUrl.trim();
    if (trimmed.toLowerCase().includes("<iframe")) {
        const srcMatch = trimmed.match(/<iframe[^>]+src=["']([^"']+)["']/i);
        if (srcMatch && srcMatch[1]) {
            return srcMatch[1].trim();
        }
    }
    return trimmed;
}

function getEmbeddableUrl(url) {
    url = normalizeVideoUrl(url);
    if (!url) return null;
    
    // 1. Auto-decodificar Base64 de Cuevana si viene en el parámetro ?v= o &v=
    if (url.includes("?v=") || url.includes("&v=")) {
        const match = url.match(/[?&]v=([^&]+)/);
        if (match && match[1]) {
            try {
                // atob decodifica Base64 en JavaScript
                const decoded = atob(match[1]);
                if (decoded.startsWith("http")) {
                    return getEmbeddableUrl(decoded); // Recursión para procesar el enlace limpio decodificado
                }
            } catch (e) {
                console.error("Error al decodificar URL Base64 de Cuevana:", e);
            }
        }
    }
    
    // 2. YouTube
    const youtubeId = getYouTubeId(url);
    if (youtubeId) {
        return `https://www.youtube.com/embed/${youtubeId}?autoplay=1&controls=1&rel=0`;
    }
    
    // 3. Google Drive
    const driveEmbedUrl = getGoogleDriveEmbedUrl(url);
    if (driveEmbedUrl) {
        return driveEmbedUrl;
    }
    
    // 3.5 Bunny Stream (iframe.mediadelivery.net)
    if (url.toLowerCase().includes("mediadelivery.net")) {
        let bunnyUrl = url.replace("/play/", "/embed/");
        if (!bunnyUrl.includes("?")) {
            bunnyUrl += "?autoplay=true&responsive=true";
        }
        return bunnyUrl;
    }

    // 4. Servidores comunes de streaming de terceros (Cuevana, etc.)
    const streamingHosts = [
        "streamwish", "streamtape", "mixdrop", "fembed", "upstream", 
        "ok.ru", "voex", "dood", "filemoon", "waaw", "cuevana",
        "vsembed", "vidlink", "videasy", "vidapi", "tiktokshopping", "martinshop"
    ];
    const lowerUrl = url.toLowerCase();
    const isStreamingHost = streamingHosts.some(host => lowerUrl.includes(host));
    
    if (isStreamingHost || lowerUrl.includes("/embed/") || lowerUrl.includes("/e/") || (lowerUrl.startsWith("http") && lowerUrl.includes("/v/"))) {
        return url;
    }
    
    return null;
}

function getDirectStreamUrl(url) {
    if (!url) return "";
    
    // Convertir enlaces de Dropbox a enlaces de streaming directo
    if (url.includes("dropbox.com")) {
        return url.replace("dl=0", "raw=1").replace("dl=1", "raw=1");
    }
    
    // Convertir enlaces de OneDrive a enlaces de streaming directo
    if (url.includes("onedrive.live.com") && url.includes("resid=")) {
        if (!url.includes("authkey=")) {
            return url.replace("redir?", "download?").replace("embed?", "download?");
        }
    }
    
    return url;
}

function loadHlsLibrary(callback) {
    if (window.Hls) {
        callback();
        return;
    }
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/hls.js@latest";
    script.onload = callback;
    script.onerror = () => alert("No se pudo cargar el reproductor de televisión en vivo.");
    document.head.appendChild(script);
}

function playVideo(video) {
    // Si es una serie, reproducir el primer capítulo por defecto o el último visto
    if (video.type === "series") {
        if (video.seasons && video.seasons.length > 0 && video.seasons[0].episodes && video.seasons[0].episodes.length > 0) {
            // Comprobar si hay un capítulo guardado en el historial de este perfil
            let historyItem = activeProfile && activeProfile.history && activeProfile.history.find(h => h.id === video.id);
            let targetEpisode = null;
            if (historyItem && historyItem.episodeId) {
                // Buscar el episodio en las temporadas
                for (let season of video.seasons) {
                    let ep = season.episodes.find(e => e.id === historyItem.episodeId);
                    if (ep) {
                        targetEpisode = ep;
                        break;
                    }
                }
            }
            
            const episodeToPlay = targetEpisode || video.seasons[0].episodes[0];
            const playableEpisode = {
                id: episodeToPlay.id,
                title: episodeToPlay.name,
                url: episodeToPlay.isLocalFile ? (sessionVideoBlobs[episodeToPlay.id] || "") : episodeToPlay.url,
                isLocalFile: episodeToPlay.isLocalFile,
                fileName: episodeToPlay.fileName,
                author: video.author,
                category: video.category,
                seriesTitle: video.title,
                seriesId: video.id,
                platform: video.platform
            };
            playVideo(playableEpisode);
        } else {
            alert("Esta serie no tiene capítulos disponibles.");
        }
        return;
    }

    currentActiveVideo = video;
    updateNextEpisodeButtonVisibility(video);
    
    // REGISTRAR INICIO EN EL HISTORIAL
    recordHistoryStart(video);
    
    const iframeContainer = document.getElementById("universal-iframe-container");
    const isHls = video.url && (video.url.toLowerCase().includes(".m3u8") || video.platform === "tv");

    if (isHls) {
        playerContainer.classList.remove("iframe-mode");
        iframeContainer.innerHTML = "";
        
        if (video.seriesTitle) {
            playerTitleDisplay.innerText = video.seriesTitle;
            playerSubtitleDisplay.innerText = video.title;
        } else {
            playerTitleDisplay.innerText = video.title;
            const catName = GENDER_NAMES[video.category] || video.category;
            playerSubtitleDisplay.innerText = video.platform === "tv"
                ? `${catName} • TV EN VIVO`
                : `${catName} • Dirigido por ${video.author || 'Desconocido'}`;
        }

        playerContainer.classList.remove("hidden");
        playerLoader.style.display = "flex";

        loadHlsLibrary(() => {
            playerLoader.style.display = "none";
            
            if (window.hlsInstance) {
                window.hlsInstance.destroy();
                window.hlsInstance = null;
            }

            if (Hls.isSupported()) {
                window.hlsInstance = new Hls({
                    maxMaxBufferLength: 10,
                    enableWorker: true
                });
                window.hlsInstance.loadSource(video.url);
                window.hlsInstance.attachMedia(videoElement);
                window.hlsInstance.on(Hls.Events.MANIFEST_PARSED, () => {
                    if (video.platform !== "tv" && activeProfile && Array.isArray(activeProfile.history)) {
                        const hist = activeProfile.history.find(h => h.id === video.id);
                        if (hist && hist.currentTime > 5) {
                            videoElement.currentTime = hist.currentTime;
                        }
                    }
                    videoElement.play();
                });
                window.hlsInstance.on(Hls.Events.ERROR, function (event, data) {
                    if (data.fatal) {
                        switch (data.type) {
                            case Hls.ErrorTypes.NETWORK_ERROR:
                                window.hlsInstance.startLoad();
                                break;
                            case Hls.ErrorTypes.MEDIA_ERROR:
                                window.hlsInstance.recoverMediaError();
                                break;
                        }
                    }
                });
            } else if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
                videoElement.src = video.url;
                videoElement.play();
            } else {
                alert("Este navegador no es compatible con transmisiones de TV en vivo.");
            }
        });
        
        resetControlsTimeout();
        return;
    }
    const embedUrl = getEmbeddableUrl(video.url);

    if (embedUrl) {
        // Modo YouTube, Google Drive o Servidores de Streaming Externos (Cuevana/etc.)
        // Aplicar el sandbox únicamente para hosts seguros (YouTube y Google Drive)
        // Se desactiva para todos los demás servidores externos de streaming ya que bloquean activamente los iframes con sandbox
        const lowerEmbedUrl = embedUrl.toLowerCase();
        const isSafeHost = lowerEmbedUrl.includes("youtube.com") || lowerEmbedUrl.includes("youtube-nocookie.com") || lowerEmbedUrl.includes("drive.google.com") || lowerEmbedUrl.includes("google.com/file");
        const sandboxAttr = isSafeHost ? `sandbox="allow-scripts allow-same-origin allow-presentation allow-forms allow-popups allow-popups-to-escape-sandbox"` : "";

        playerContainer.classList.add("iframe-mode");
        iframeContainer.innerHTML = `
            <iframe 
                src="${embedUrl}" 
                frameborder="0" 
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" 
                allowfullscreen 
                ${sandboxAttr}
                style="width: 100%; height: 100%;">
            </iframe>
        `;
        
        if (video.seriesTitle) {
            playerTitleDisplay.innerText = video.seriesTitle;
            playerSubtitleDisplay.innerText = video.title;
        } else {
            playerTitleDisplay.innerText = video.title;
            const catName = GENDER_NAMES[video.category] || video.category;
            playerSubtitleDisplay.innerText = `${catName} • Dirigido por ${video.author || 'Desconocido'}`;
        }
        
        playerContainer.classList.remove("hidden");
        playerLoader.style.display = "none";
        
        // Mostrar cabecera de salida con desvanecimiento automático
        resetControlsTimeout();
        return;
    }

    // Modo Video Local / Directo
    playerContainer.classList.remove("iframe-mode");
    iframeContainer.innerHTML = "";

    // Si es un archivo local y no se ha vinculado en esta sesión, pedir vinculación
    if (video.isLocalFile && (!video.url || !sessionVideoBlobs[video.id])) {
        relinkLocalVideo(video);
        return;
    }

    videoElement.src = getDirectStreamUrl(video.url);
    
    // REANUDAR POSICIÓN DE REPRODUCCIÓN (solo para HTML5 directo/local)
    const targetId = video.seriesId ? video.seriesId : video.id;
    let historyItem = activeProfile && activeProfile.history && activeProfile.history.find(h => h.id === targetId);
    if (historyItem && historyItem.currentTime > 5 && historyItem.progress < 0.95) {
        const shouldResume = !video.seriesId || (historyItem.episodeId === video.id);
        if (shouldResume) {
            const onLoadedMetadata = () => {
                videoElement.currentTime = historyItem.currentTime;
                videoElement.removeEventListener('loadedmetadata', onLoadedMetadata);
            };
            videoElement.addEventListener('loadedmetadata', onLoadedMetadata);
        }
    }
    
    if (video.seriesTitle) {
        playerTitleDisplay.innerText = video.seriesTitle;
        playerSubtitleDisplay.innerText = video.title;
    } else {
        playerTitleDisplay.innerText = video.title;
        const catName = GENDER_NAMES[video.category] || video.category;
        playerSubtitleDisplay.innerText = `${catName} • Dirigido por ${video.author || 'Desconocido'}`;
    }

    playerContainer.classList.remove("hidden");
    playerContainer.classList.add("controls-active");
    
    playerLoader.style.display = "flex";
    
    videoElement.play()
        .then(() => {
            updatePlayPauseButton(true);
        })
        .catch(err => {
            console.log("Error al autoreproducir:", err);
            updatePlayPauseButton(false);
        });

    resetControlsTimeout();
}

// ==========================================================================
// FUNCIONES AUXILIARES DE HISTORIAL
// ==========================================================================

let lastProfileServerSave = 0;

function recordHistoryStart(video) {
    if (!activeProfile) return;
    
    const targetId = video.seriesId ? video.seriesId : video.id;
    activeProfile.history = activeProfile.history || [];
    
    let historyItem = activeProfile.history.find(h => h.id === targetId);
    if (!historyItem) {
        historyItem = {
            id: targetId,
            type: video.seriesId ? "series" : "movie"
        };
        activeProfile.history.unshift(historyItem);
    } else {
        // Mover al inicio (más recientemente visto)
        activeProfile.history = activeProfile.history.filter(h => h.id !== targetId);
        activeProfile.history.unshift(historyItem);
    }
    
    historyItem.episodeId = video.seriesId ? video.id : null;
    historyItem.episodeTitle = video.seriesId ? video.title : null;
    historyItem.timestamp = Date.now();
    
    if (historyItem.progress === undefined) {
        historyItem.progress = 0.05; // 5% de progreso inicial para marcar que empezó
        historyItem.currentTime = 0;
        historyItem.duration = 0;
    }
    
    saveProfiles();
}

function updatePlaybackHistory() {
    if (!activeProfile || !currentActiveVideo) return;
    
    // Ignorar si el reproductor está oculto u omitir si es modo iframe
    if (playerContainer.classList.contains("hidden") || playerContainer.classList.contains("iframe-mode")) return;
    
    const targetId = currentActiveVideo.seriesId ? currentActiveVideo.seriesId : currentActiveVideo.id;
    activeProfile.history = activeProfile.history || [];
    
    let historyItem = activeProfile.history.find(h => h.id === targetId);
    if (!historyItem) {
        historyItem = {
            id: targetId,
            type: currentActiveVideo.seriesId ? "series" : "movie"
        };
        activeProfile.history.unshift(historyItem);
    } else {
        // Asegurar que esté al inicio
        activeProfile.history = activeProfile.history.filter(h => h.id !== targetId);
        activeProfile.history.unshift(historyItem);
    }
    
    historyItem.episodeId = currentActiveVideo.seriesId ? currentActiveVideo.id : null;
    historyItem.episodeTitle = currentActiveVideo.seriesId ? currentActiveVideo.title : null;
    historyItem.currentTime = videoElement.currentTime;
    historyItem.duration = videoElement.duration || 0;
    historyItem.progress = historyItem.duration > 0 ? (historyItem.currentTime / historyItem.duration) : 0;
    historyItem.timestamp = Date.now();
    
    // Auto-marcar como visto si el progreso supera el 90%
    if (historyItem.progress >= 0.90) {
        activeProfile.watched = activeProfile.watched || [];
        if (!activeProfile.watched.includes(currentActiveVideo.id)) {
            activeProfile.watched.push(currentActiveVideo.id);
            renderVideoRows();
        }
    }
    
    // Guardar en almacenamiento local
    localStorage.setItem("movieflix_profiles", JSON.stringify(profiles));
    
    // Guardar diferido en el servidor cada 15 segundos
    const now = Date.now();
    if (now - lastProfileServerSave > 15000) {
        saveProfiles();
        lastProfileServerSave = now;
    }
}

function getNextEpisode(seriesId, currentEpisodeId) {
    const allVideos = getAllVideos();
    const series = allVideos.find(v => v.id === seriesId);
    if (!series || !series.seasons) return null;
    
    let foundCurrent = false;
    for (let s = 0; s < series.seasons.length; s++) {
        const season = series.seasons[s];
        for (let e = 0; e < season.episodes.length; e++) {
            const ep = season.episodes[e];
            if (foundCurrent) {
                return {
                    episode: ep,
                    seasonIndex: s,
                    episodeIndex: e
                };
            }
            if (ep.id === currentEpisodeId) {
                foundCurrent = true;
            }
        }
    }
    return null;
}

function handleVideoEnded() {
    if (!activeProfile || !currentActiveVideo) return;
    
    const targetId = currentActiveVideo.seriesId ? currentActiveVideo.seriesId : currentActiveVideo.id;
    
    if (currentActiveVideo.seriesId) {
        // Buscar el siguiente capítulo
        const next = getNextEpisode(currentActiveVideo.seriesId, currentActiveVideo.id);
        if (next) {
            // Actualizar historial al siguiente capítulo al 0%
            let historyItem = activeProfile.history && activeProfile.history.find(h => h.id === targetId);
            if (historyItem) {
                historyItem.episodeId = next.episode.id;
                historyItem.episodeTitle = next.episode.name;
                historyItem.currentTime = 0;
                historyItem.progress = 0;
                historyItem.timestamp = Date.now();
            }
            saveProfiles();
            exitVideoPlayer();
            renderVideoRows();
            return;
        }
    }
    
    // Si es película o el último capítulo de la serie, remover del historial
    if (activeProfile.history) {
        activeProfile.history = activeProfile.history.filter(h => h.id !== targetId);
    }
    saveProfiles();
    exitVideoPlayer();
    renderVideoRows();
}

function exitVideoPlayer() {
    const seriesId = currentActiveVideo && currentActiveVideo.seriesId;
    const episodeId = currentActiveVideo && currentActiveVideo.id;

    videoElement.pause();
    videoElement.src = "";
    
    if (window.hlsInstance) {
        window.hlsInstance.destroy();
        window.hlsInstance = null;
    }
    
    // Detener e iframe si existe para apagar el sonido de YouTube
    const iframeContainer = document.getElementById("universal-iframe-container");
    iframeContainer.innerHTML = "";
    
    playerContainer.classList.add("hidden");
    playerContainer.classList.remove("iframe-mode");
    clearTimeout(controlsTimeout);
    document.body.style.overflow = "auto";
    
    // Guardar historial al salir y refrescar filas del dashboard
    saveProfiles();
    renderVideoRows();

    // Si era un capítulo de serie, reabrir el menú de capítulos de la serie
    if (seriesId) {
        const seriesVideo = getAllVideos().find(v => v.id === seriesId);
        if (seriesVideo) {
            openDetailsModal(seriesVideo, true, episodeId);
        }
    }
}

function updateNextEpisodeButtonVisibility(video) {
    let showNext = false;
    if (video && video.seriesId) {
        const next = getNextEpisode(video.seriesId, video.id);
        if (next) {
            showNext = true;
        }
    }
    
    if (ctrlNextEpisodeBtn) {
        if (showNext) {
            ctrlNextEpisodeBtn.classList.remove("hidden");
        } else {
            ctrlNextEpisodeBtn.classList.add("hidden");
        }
    }
    
    if (playerNextEpisodeTopBtn) {
        if (showNext) {
            playerNextEpisodeTopBtn.classList.remove("hidden");
        } else {
            playerNextEpisodeTopBtn.classList.add("hidden");
        }
    }
}

function playNextEpisode() {
    if (!currentActiveVideo || !currentActiveVideo.seriesId) return;
    
    // Guardar progreso del actual
    updatePlaybackHistory();
    
    const next = getNextEpisode(currentActiveVideo.seriesId, currentActiveVideo.id);
    if (next) {
        const seriesVideo = getAllVideos().find(v => v.id === currentActiveVideo.seriesId);
        const nextEpisode = next.episode;
        const playableEpisode = {
            id: nextEpisode.id,
            title: nextEpisode.name,
            url: nextEpisode.isLocalFile ? (sessionVideoBlobs[nextEpisode.id] || "") : nextEpisode.url,
            isLocalFile: nextEpisode.isLocalFile,
            fileName: nextEpisode.fileName,
            author: seriesVideo ? seriesVideo.author : currentActiveVideo.author,
            category: seriesVideo ? seriesVideo.category : currentActiveVideo.category,
            seriesTitle: seriesVideo ? seriesVideo.title : currentActiveVideo.seriesTitle,
            seriesId: currentActiveVideo.seriesId
        };
        
        playVideo(playableEpisode);
    }
}

function togglePlayPause() {
    if (videoElement.paused) {
        videoElement.play();
        updatePlayPauseButton(true);
        showCenterPlayIcon("play");
    } else {
        videoElement.pause();
        updatePlayPauseButton(false);
        showCenterPlayIcon("pause");
    }
}

function updatePlayPauseButton(isPlaying) {
    if (isPlaying) {
        ctrlPlayBtn.innerHTML = `<i data-lucide="pause"></i>`;
    } else {
        ctrlPlayBtn.innerHTML = `<i data-lucide="play"></i>`;
    }
    lucide.createIcons();
}

function showCenterPlayIcon(state) {
    centerPlayBtn.classList.remove("show-pop");
    void centerPlayBtn.offsetWidth;
    
    if (state === "play") {
        centerPlayIcon.setAttribute("data-lucide", "play");
    } else {
        centerPlayIcon.setAttribute("data-lucide", "pause");
    }
    lucide.createIcons();
    centerPlayBtn.classList.add("show-pop");
}

function skipTime(amount) {
    videoElement.currentTime += amount;
}

function handleVolumeChange() {
    videoElement.volume = ctrlVolumeSlider.value;
    videoElement.muted = (videoElement.volume === 0);
    updateVolumeIcon();
}

function toggleMute() {
    if (videoElement.muted) {
        videoElement.muted = false;
        videoElement.volume = ctrlVolumeSlider.value || 1;
    } else {
        videoElement.muted = true;
    }
    updateVolumeIcon();
}

function updateVolumeIcon() {
    if (videoElement.muted || videoElement.volume === 0) {
        ctrlVolumeBtn.innerHTML = `<i data-lucide="volume-x"></i>`;
        ctrlVolumeSlider.value = 0;
    } else if (videoElement.volume < 0.5) {
        ctrlVolumeBtn.innerHTML = `<i data-lucide="volume-1"></i>`;
        ctrlVolumeSlider.value = videoElement.volume;
    } else {
        ctrlVolumeBtn.innerHTML = `<i data-lucide="volume-2"></i>`;
        ctrlVolumeSlider.value = videoElement.volume;
    }
    lucide.createIcons();
}

function updateTimeDisplay() {
    const curTime = formatTime(videoElement.currentTime);
    const durTime = formatTime(videoElement.duration || 0);

    timeCurrent.innerText = curTime;
    timeDuration.innerText = durTime;

    if (videoElement.duration) {
        const percent = (videoElement.currentTime / videoElement.duration) * 100;
        playerCurrentProgress.style.width = `${percent}%`;
    }
}

function formatTime(seconds) {
    const s = Math.floor(seconds % 60);
    const m = Math.floor((seconds / 60) % 60);
    const h = Math.floor(seconds / 3600);

    const pad = (num) => num.toString().padStart(2, "0");

    if (h > 0) {
        return `${h}:${pad(m)}:${pad(s)}`;
    }
    return `${m}:${pad(s)}`;
}

function updateBufferDisplay() {
    if (videoElement.buffered.length > 0 && videoElement.duration) {
        const bufferedEnd = videoElement.buffered.end(videoElement.buffered.length - 1);
        const percent = (bufferedEnd / videoElement.duration) * 100;
        playerBuffer.style.width = `${percent}%`;
    }
}

function setVideoProgress(e) {
    const rect = playerProgressContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    videoElement.currentTime = pos * videoElement.duration;
}

function handleProgressBarHover(e) {
    const rect = playerProgressContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    const hoverSeconds = pos * videoElement.duration;

    if (!isNaN(hoverSeconds)) {
        playerHoverTime.innerText = formatTime(hoverSeconds);
        playerHoverTime.style.left = `${e.clientX - rect.left}px`;
    }
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        playerContainer.requestFullscreen()
            .then(() => {
                ctrlFullscreenBtn.innerHTML = `<i data-lucide="minimize"></i>`;
                lucide.createIcons();
            })
            .catch(err => {
                console.log("Error al activar pantalla completa:", err);
            });
    } else {
        document.exitFullscreen();
        ctrlFullscreenBtn.innerHTML = `<i data-lucide="maximize"></i>`;
        lucide.createIcons();
    }
}

function selectPlaybackSpeed(speedBtn) {
    const speed = parseFloat(speedBtn.dataset.speed);
    videoElement.playbackRate = speed;

    document.querySelectorAll(".speed-opt").forEach(opt => {
        opt.classList.remove("active");
    });
    speedBtn.classList.add("active");
    
    ctrlSpeedBtn.querySelector("span").innerText = speed === 1 ? "Normal" : `${speed}x`;
    speedOptionsContainer.classList.add("hidden");
}

function resetControlsTimeout() {
    playerContainer.classList.add("controls-active");
    playerContainer.style.cursor = "default";
    clearTimeout(controlsTimeout);

    const isIframeMode = playerContainer.classList.contains("iframe-mode");
    if (isIframeMode || !videoElement.paused) {
        controlsTimeout = setTimeout(() => {
            playerContainer.classList.remove("controls-active");
            playerContainer.style.cursor = "none";
            speedOptionsContainer.classList.add("hidden");
        }, 3000);
    }
}

// ==========================================================================
// 11. MANEJADORES DE EVENTOS GLOBALES
// ==========================================================================

function setupGlobalEvents() {
    // Auxiliar para auto-desplazar elementos al enfocarse en Smart TV
    const makeElementAutoScrollOnFocus = (el) => {
        if (!el) return;
        el.addEventListener("focus", () => {
            el.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    };

    // Registrar elementos enfocables del modal de detalles para auto-scroll
    makeElementAutoScrollOnFocus(detailsCloseBtn);
    makeElementAutoScrollOnFocus(detailsPlayBtn);
    makeElementAutoScrollOnFocus(detailsEpisodesBtn);
    makeElementAutoScrollOnFocus(detailsBackToInfoBtn);
    makeElementAutoScrollOnFocus(detailsFavoriteBtn);
    makeElementAutoScrollOnFocus(detailsEditBtn);
    makeElementAutoScrollOnFocus(detailsDeleteBtn);
    makeElementAutoScrollOnFocus(seasonSelector);

    if (episodesScrollDownBtn) {
        episodesScrollDownBtn.onclick = (e) => {
            e.preventDefault();
            const wrapper = document.querySelector(".modal-content-wrapper");
            if (wrapper) {
                wrapper.scrollBy({ top: 350, behavior: "smooth" });
            }
        };
        makeElementAutoScrollOnFocus(episodesScrollDownBtn);
    }

    if (episodesScrollUpBtn) {
        episodesScrollUpBtn.onclick = (e) => {
            e.preventDefault();
            const wrapper = document.querySelector(".modal-content-wrapper");
            if (wrapper) {
                wrapper.scrollTo({ top: 0, behavior: "smooth" });
            }
        };
        makeElementAutoScrollOnFocus(episodesScrollUpBtn);
    }

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    currentProfileTrigger.addEventListener("click", (e) => {
        e.stopPropagation();
        profileDropdown.classList.toggle("hidden");
    });

    document.addEventListener("click", () => {
        profileDropdown.classList.add("hidden");
    });

    dropdownManageProfiles.onclick = () => {
        mainDashboard.classList.add("hidden");
        mainDashboard.classList.remove("active");
        profileScreen.classList.remove("hidden");
        profileScreen.classList.add("active");
        renderProfilesScreen();
        toggleProfileManagement();
    };

    dropdownExitProfile.onclick = () => {
        mainDashboard.classList.add("hidden");
        mainDashboard.classList.remove("active");
        profileScreen.classList.remove("hidden");
        profileScreen.classList.add("active");
        renderProfilesScreen();
    };

    // Acciones de Vinculación de Cuenta de Google (Drive)
    const handleGoogleLinkClick = (e) => {
        e.preventDefault();
        // Abrir en una pestaña nueva del navegador principal para evitar el bloqueo de seguridad de Google en WebView/PWA
        window.open("https://accounts.google.com", "_blank");
    };

    if (profileLinkGoogle) {
        profileLinkGoogle.onclick = handleGoogleLinkClick;
    }

    if (dropdownLinkGoogle) {
        dropdownLinkGoogle.onclick = handleGoogleLinkClick;
    }

    if (profileLogoutLink) {
        profileLogoutLink.onclick = async (e) => {
            e.preventDefault();
            if (typeof window.supabaseSignOut === "function") {
                await window.supabaseSignOut();
            }
            loginErrorMsg.classList.add("hidden");
            if (loginPasswordInput) loginPasswordInput.value = "";
            setupSiteAuthentication();
        };
    }

    if (dropdownLogoutApp) {
        dropdownLogoutApp.onclick = async (e) => {
            e.preventDefault();
            if (typeof window.supabaseSignOut === "function") {
                await window.supabaseSignOut();
            }
            loginErrorMsg.classList.add("hidden");
            if (loginPasswordInput) loginPasswordInput.value = "";
            mainDashboard.classList.add("hidden");
            mainDashboard.classList.remove("active");
            setupSiteAuthentication();
        };
    }

    manageProfilesBtn.onclick = toggleProfileManagement;

    profileModalCloseBtn.onclick = closeProfileModal;
    profileModalBackdrop.onclick = closeProfileModal;
    profileModalCancelBtn.onclick = closeProfileModal;
    profileForm.onsubmit = handleProfileSubmit;

    // Manejar clics en los Canales de Plataformas (Filtros)
    const channelCards = document.querySelectorAll(".channel-card");
    const channelsClearBtn = document.getElementById("channels-clear-btn");

    const updateChannelUI = (activePlatform) => {
        channelCards.forEach(card => {
            if (card.dataset.platform === activePlatform) {
                card.classList.add("active");
            } else {
                card.classList.remove("active");
            }
        });

        if (activePlatform === "all") {
            if (channelsClearBtn) channelsClearBtn.classList.add("hidden");
        } else {
            if (channelsClearBtn) channelsClearBtn.classList.remove("hidden");
        }
    };

    channelCards.forEach(card => {
        makeElementAutoScrollOnFocus(card);

        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                card.click();
            }
        });

        card.addEventListener("click", () => {
            const platform = card.dataset.platform;
            currentPlatformFilter = platform;
            updateChannelUI(platform);
            renderVideoRows();
        });
    });

    if (channelsClearBtn) {
        channelsClearBtn.onclick = () => {
            currentPlatformFilter = "all";
            updateChannelUI("all");
            renderVideoRows();
        };
    }

    // Renderizar avatares en la cuadrícula de personajes de forma dinámica
    const imageOptionsGrid = document.getElementById("image-options-grid");
    if (imageOptionsGrid) {
        imageOptionsGrid.innerHTML = "";
        imageOptionsGrid.style.display = "grid";
        imageOptionsGrid.style.gridTemplateColumns = "repeat(4, 1fr)";
        imageOptionsGrid.style.gap = "0.5rem";
        imageOptionsGrid.style.maxWidth = "250px";

        for (const key of Object.keys(DEFAULT_AVATAR_IMAGES)) {
            const opt = document.createElement("div");
            opt.className = "avatar-opt";
            opt.dataset.type = "image";
            opt.dataset.value = key;
            opt.style.backgroundImage = `url('${DEFAULT_AVATAR_IMAGES[key]}')`;
            opt.style.backgroundSize = "cover";
            opt.style.backgroundPosition = "center";
            opt.style.borderRadius = "var(--radius-sm)";
            imageOptionsGrid.appendChild(opt);
        }
    }

    const modalAvatarOpts = document.querySelectorAll("#profile-modal .avatar-opt");
    modalAvatarOpts.forEach(opt => {
        opt.addEventListener("click", () => {
            modalAvatarOpts.forEach(o => o.classList.remove("selected"));
            opt.classList.add("selected");
            
            if (opt.id === "custom-avatar-preview") {
                if (opt.dataset.value) {
                    currentSelectedAvatarType = "custom";
                    currentSelectedAvatarValue = opt.dataset.value;
                } else {
                    document.getElementById("profile-custom-avatar-input").click();
                }
            } else {
                currentSelectedAvatarType = opt.dataset.type || "color";
                currentSelectedAvatarValue = opt.dataset.value || "purple";
            }
        });
    });

    const btnUploadAvatar = document.getElementById("btn-upload-avatar");
    const customAvatarInput = document.getElementById("profile-custom-avatar-input");
    const customAvatarPreview = document.getElementById("custom-avatar-preview");
    const customAvatarFilename = document.getElementById("custom-avatar-filename");

    if (btnUploadAvatar && customAvatarInput) {
        btnUploadAvatar.onclick = (e) => {
            e.preventDefault();
            customAvatarInput.click();
        };
    }

    if (customAvatarInput) {
        customAvatarInput.onchange = (e) => {
            const file = e.target.files[0];
            if (!file) return;

            if (customAvatarFilename) {
                customAvatarFilename.innerText = file.name;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                const base64Url = event.target.result;
                
                if (customAvatarPreview) {
                    customAvatarPreview.innerHTML = "";
                    customAvatarPreview.style.backgroundImage = `url('${base64Url}')`;
                    customAvatarPreview.style.backgroundSize = "cover";
                    customAvatarPreview.style.backgroundPosition = "center";
                    customAvatarPreview.dataset.value = base64Url;
                    
                    modalAvatarOpts.forEach(o => o.classList.remove("selected"));
                    customAvatarPreview.classList.add("selected");
                }
                
                currentSelectedAvatarType = "custom";
                currentSelectedAvatarValue = base64Url;
            };
            reader.readAsDataURL(file);
        };
    }

    searchToggleBtn.addEventListener("click", () => {
        const box = document.getElementById("search-box");
        box.classList.toggle("active");
        if (box.classList.contains("active")) {
            searchInput.focus();
        } else {
            searchInput.value = "";
            clearSearchBtn.classList.add("hidden");
            renderVideoRows();
        }
    });

    searchInput.addEventListener("input", () => {
        if (searchInput.value.trim() !== "") {
            clearSearchBtn.classList.remove("hidden");
        } else {
            clearSearchBtn.classList.add("hidden");
        }
        performSearch();
    });

    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchInput.focus();
        clearSearchBtn.classList.add("hidden");
        performSearch();
    });

    // Navegación unificada para escritorio y móvil
    document.querySelectorAll(".nav-link, .mobile-menu-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            
            // Cerrar menú lateral en móvil al navegar
            mobileMenuOverlay.classList.add("hidden");

            // Desmarcar todos los enlaces activos
            document.querySelectorAll(".nav-link, .mobile-menu-link").forEach(l => l.classList.remove("active"));
            
            const target = link.dataset.target;
            
            // Marcar activos los enlaces correspondientes al target en ambos menús
            document.querySelectorAll(`[data-target="${target}"]`).forEach(l => l.classList.add("active"));

            // Limpiar buscador si se cambia de sección
            searchInput.value = "";
            clearSearchBtn.classList.add("hidden");
            document.getElementById("search-box").classList.remove("active");

            // Si es diferente a "tv", resetear el filtro de canales a "all"
            if (target !== "tv") {
                currentPlatformFilter = "all";
                updateChannelUI("all");
            }

            const allVideos = getAllVideos();

            if (target === "my-list") {
                const favoriteVideos = allVideos.filter(v => activeProfile.favorites.includes(v.id));
                mainContent.innerHTML = "";
                if (favoriteVideos.length === 0) {
                    const row = document.createElement("div");
                    row.className = "video-row";
                    row.innerHTML = `
                        <h2 class="row-title"><i data-lucide="check-circle"></i> Mi Lista</h2>
                        <div class="row-empty-message">
                            No has agregado ningún contenido a tu lista todavía. Explora el catálogo y presiona el botón (+) para agregarlo.
                        </div>
                    `;
                    mainContent.appendChild(row);
                    lucide.createIcons();
                } else {
                    createVideoRow("Mi Lista", favoriteVideos, "check-circle");
                }
            } else if (target === "series") {
                renderVideoRows("series");
            } else if (target === "movies") {
                renderVideoRows("movie");
            } else if (target === "anime") {
                renderVideoRows("anime");
            } else if (target === "home") {
                renderVideoRows("all");
            } else if (target === "tv") {
                currentPlatformFilter = "tv";
                updateChannelUI("tv");
                renderVideoRows("all");
            }

            // Direccionamiento (scroll suave) abajo del banner principal según la opción elegida
            const yOffset = -75; // Offset por la barra de navegación fija
            let targetEl = null;
            if (target === "home") {
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else if (target === "tv") {
                targetEl = document.querySelector(".channels-section");
            } else {
                targetEl = document.getElementById("main-content");
            }

            if (targetEl) {
                const y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
                window.scrollTo({ top: y, behavior: "smooth" });
            }
        });
    });

    // Controladores de apertura y cierre del Menú de Hamburguesa Móvil
    if (hamburgerMenuBtn) {
        hamburgerMenuBtn.onclick = () => {
            mobileMenuOverlay.classList.remove("hidden");
        };
    }
    if (mobileMenuCloseBtn) {
        mobileMenuCloseBtn.onclick = () => {
            mobileMenuOverlay.classList.add("hidden");
        };
    }
    if (mobileMenuBackdrop) {
        mobileMenuBackdrop.onclick = () => {
            mobileMenuOverlay.classList.add("hidden");
        };
    }

    detailsCloseBtn.onclick = closeDetailsModal;
    detailsBackdrop.onclick = closeDetailsModal;

    // Vinculación de Tipo de Contenido (Película vs Serie)
    if (videoTypeSelect) {
        videoTypeSelect.onchange = () => {
            if (videoTypeSelect.value === "series") {
                if (formMovieVideoSection) formMovieVideoSection.classList.add("hidden");
                if (formSeriesEpisodesSection) formSeriesEpisodesSection.classList.remove("hidden");
                
                // Inicializar serie por defecto si está vacía
                if (formSeasons.length === 0) {
                    formSeasons = [
                        {
                            id: Date.now(),
                            name: "Temporada 1",
                            episodes: [
                                {
                                    id: "ep_" + Date.now() + "_" + Math.floor(Math.random() * 10000),
                                    name: "Capítulo 1",
                                    duration: "",
                                    url: "",
                                    isLocalFile: false,
                                    fileName: ""
                                }
                            ]
                        }
                    ];
                }
                renderFormSeasons();
            } else {
                if (formMovieVideoSection) formMovieVideoSection.classList.remove("hidden");
                if (formSeriesEpisodesSection) formSeriesEpisodesSection.classList.add("hidden");
            }
        };
    }

    if (btnAddSeason) {
        btnAddSeason.onclick = () => {
            formSeasons.push({
                id: Date.now(),
                name: "Temporada " + (formSeasons.length + 1),
                episodes: [
                    {
                        id: "ep_" + Date.now() + "_" + Math.floor(Math.random() * 10000),
                        name: "Capítulo 1",
                        duration: "",
                        url: "",
                        isLocalFile: false,
                        fileName: ""
                    }
                ]
            });
            renderFormSeasons();
        };
    }

    // Tabs para agregar película (URL vs Archivo)
    const tabVideoUrl = document.getElementById("tab-video-url");
    const tabVideoFile = document.getElementById("tab-video-file");
    const contentVideoUrl = document.getElementById("content-video-url");
    const contentVideoFile = document.getElementById("content-video-file");

    tabVideoUrl.onclick = () => {
        tabVideoUrl.classList.add("active");
        tabVideoFile.classList.remove("active");
        contentVideoUrl.classList.remove("hidden");
        contentVideoFile.classList.add("hidden");
    };
    tabVideoFile.onclick = () => {
        tabVideoFile.classList.add("active");
        tabVideoUrl.classList.remove("active");
        contentVideoFile.classList.remove("hidden");
        contentVideoUrl.classList.add("hidden");
    };

    const tabPosterUrl = document.getElementById("tab-poster-url");
    const tabPosterFile = document.getElementById("tab-poster-file");
    const contentPosterUrl = document.getElementById("content-poster-url");
    const contentPosterFile = document.getElementById("content-poster-file");

    tabPosterUrl.onclick = () => {
        tabPosterUrl.classList.add("active");
        tabPosterFile.classList.remove("active");
        contentPosterUrl.classList.remove("hidden");
        contentPosterFile.classList.add("hidden");
    };
    tabPosterFile.onclick = () => {
        tabPosterFile.classList.add("active");
        tabPosterUrl.classList.remove("active");
        contentPosterFile.classList.remove("hidden");
        contentPosterUrl.classList.add("hidden");
    };

    // Lógica para añadir contenido (escritorio y móvil) protegido por contraseña maestra
    const handleAddVideoClick = (e) => {
        if (e) e.preventDefault();
        
        if (!checkMasterPassword("Introduce la contraseña maestra para añadir contenido:")) return;

        mobileMenuOverlay.classList.add("hidden"); // Asegurar cerrar el menú móvil
        tabVideoUrl.click();
        tabPosterUrl.click();
        openAddVideoModal();
    };
    navAddVideo.onclick = handleAddVideoClick;
    if (mobileNavAddSidebar) {
        mobileNavAddSidebar.onclick = handleAddVideoClick;
    }
    addVideoCloseBtn.onclick = closeAddVideoModal;
    addVideoBackdrop.onclick = closeAddVideoModal;
    addVideoCancel.onclick = closeAddVideoModal;
    addVideoForm.onsubmit = handleAddVideoSubmit;
    btnCuevanaAutofill.onclick = handleCuevanaAutofill;

    playerBackBtn.onclick = exitVideoPlayer;
    ctrlPlayBtn.onclick = togglePlayPause;
    centerPlayBtn.onclick = togglePlayPause;
    
    videoElement.onclick = (e) => {
        if (e.target === videoElement) {
            togglePlayPause();
        }
    };

    ctrlRewindBtn.onclick = () => skipTime(-10);
    ctrlForwardBtn.onclick = () => skipTime(10);
    if (ctrlNextEpisodeBtn) {
        ctrlNextEpisodeBtn.onclick = playNextEpisode;
    }
    if (playerNextEpisodeTopBtn) {
        playerNextEpisodeTopBtn.onclick = playNextEpisode;
    }
    
    ctrlVolumeBtn.onclick = toggleMute;
    ctrlVolumeSlider.addEventListener("input", handleVolumeChange);

    videoElement.addEventListener("waiting", () => {
        playerLoader.style.display = "flex";
    });
    videoElement.addEventListener("canplay", () => {
        playerLoader.style.display = "none";
    });
    videoElement.addEventListener("error", () => {
        // Ignorar el error si el reproductor está oculto (evita falsas alarmas al inicializar con src vacía)
        if (playerContainer.classList.contains("hidden")) return;

        playerLoader.style.display = "none";
        alert("Error de reproducción: No se pudo cargar el archivo de video.\n\nPor favor verifica:\n1. Que la ruta esté escrita con barras diagonales ('/') y no invertidas ('\\').\n2. Que el archivo esté dentro de la carpeta del proyecto (ej: 'assets/video.mp4') y estés ejecutando un servidor local (ej: npx serve).\n3. Si abriste la página con doble clic (file://), los navegadores bloquean la carga de otros archivos locales por seguridad. Debes usar un servidor local.\n4. Que el formato de video sea compatible (se recomienda .mp4 en codec H.264).");
        exitVideoPlayer();
    });
    
    videoElement.addEventListener("timeupdate", updateTimeDisplay);
    videoElement.addEventListener("timeupdate", updatePlaybackHistory);
    videoElement.addEventListener("progress", updateBufferDisplay);
    videoElement.addEventListener("ended", handleVideoEnded);
    
    playerProgressContainer.addEventListener("click", setVideoProgress);
    playerProgressContainer.addEventListener("mousemove", handleProgressBarHover);

    ctrlFullscreenBtn.onclick = toggleFullscreen;
    document.addEventListener("fullscreenchange", () => {
        if (!document.fullscreenElement) {
            ctrlFullscreenBtn.innerHTML = `<i data-lucide="maximize"></i>`;
        } else {
            ctrlFullscreenBtn.innerHTML = `<i data-lucide="minimize"></i>`;
        }
        lucide.createIcons();
    });

    ctrlSpeedBtn.onclick = (e) => {
        e.stopPropagation();
        speedOptionsContainer.classList.toggle("hidden");
    };

    document.querySelectorAll(".speed-opt").forEach(opt => {
        opt.onclick = () => selectPlaybackSpeed(opt);
    });

    document.addEventListener("click", () => {
        speedOptionsContainer.classList.add("hidden");
    });

    playerContainer.addEventListener("mousemove", resetControlsTimeout);
    playerContainer.addEventListener("click", resetControlsTimeout);

    document.addEventListener("keydown", (e) => {
        if (playerContainer.classList.contains("hidden")) return;

        switch (e.key.toLowerCase()) {
            case " ":
            case "k":
                e.preventDefault();
                togglePlayPause();
                break;
            case "arrowleft":
            case "j":
                e.preventDefault();
                skipTime(-10);
                break;
            case "arrowright":
            case "l":
                e.preventDefault();
                skipTime(10);
                break;
            case "arrowup":
                e.preventDefault();
                videoElement.volume = Math.min(videoElement.volume + 0.1, 1);
                ctrlVolumeSlider.value = videoElement.volume;
                handleVolumeChange();
                break;
            case "arrowdown":
                e.preventDefault();
                videoElement.volume = Math.max(videoElement.volume - 0.1, 0);
                ctrlVolumeSlider.value = videoElement.volume;
                handleVolumeChange();
                break;
            case "m":
                e.preventDefault();
                toggleMute();
                break;
            case "f":
                e.preventDefault();
                toggleFullscreen();
                break;
            case "escape":
                if (!playerContainer.classList.contains("hidden")) {
                    exitVideoPlayer();
                }
                break;
        }
        resetControlsTimeout();
    });

    // ==========================================================================
    // CONTROLADORES DE LA NAVEGACIÓN INFERIOR MÓVIL (ESTILO NETFLIX)
    // ==========================================================================
    const mobNavHome = document.getElementById("mobile-nav-home");
    const mobNavSearch = document.getElementById("mobile-nav-search");
    const mobNavMenu = document.getElementById("mobile-nav-menu");

    const bottomSheetMenu = document.getElementById("bottom-sheet-menu");
    const bottomSheetBackdrop = document.getElementById("bottom-sheet-backdrop");
    const bottomSheetClose = document.getElementById("bottom-sheet-close");
    const bottomSheetSwitchProfile = document.getElementById("bottom-sheet-switch-profile");
    const bottomSheetMyList = document.getElementById("bottom-sheet-my-list");
    const bottomSheetAddVideo = document.getElementById("bottom-sheet-add-video");
    const bottomSheetLogout = document.getElementById("bottom-sheet-logout");

    // Auxiliar para establecer el botón inferior activo
    const setMobileBottomNavActive = (activeId) => {
        document.querySelectorAll(".mobile-bottom-nav-item").forEach(item => {
            item.classList.remove("active");
        });
        const activeItem = document.getElementById(activeId);
        if (activeItem) {
            activeItem.classList.add("active");
        }
    };

    if (mobNavHome) {
        mobNavHome.onclick = (e) => {
            e.preventDefault();
            setMobileBottomNavActive("mobile-nav-home");
            
            // Limpiar buscador
            searchInput.value = "";
            clearSearchBtn.classList.add("hidden");
            document.getElementById("search-box").classList.remove("active");
            
            // Mostrar banner y canales
            heroBanner.classList.remove("hidden");
            const channelsSection = document.querySelector(".channels-section");
            if (channelsSection) {
                channelsSection.classList.remove("hidden");
            }
            
            // Navegar a home
            document.querySelectorAll(".nav-link, .mobile-menu-link").forEach(l => l.classList.remove("active"));
            document.querySelectorAll('[data-target="home"]').forEach(l => l.classList.add("active"));
            
            renderVideoRows("all");
            window.scrollTo({ top: 0, behavior: "smooth" });
        };
    }

    if (mobNavSearch) {
        mobNavSearch.onclick = (e) => {
            e.preventDefault();
            setMobileBottomNavActive("mobile-nav-search");
            
            // Activar cuadro de búsqueda y enfocar
            const box = document.getElementById("search-box");
            if (box && !box.classList.contains("active")) {
                box.classList.add("active");
            }
            searchInput.focus();
            window.scrollTo({ top: 0, behavior: "smooth" });
        };
    }

    // Al escribir en el buscador o borrar, actualizar el botón activo de la barra inferior
    searchInput.addEventListener("input", () => {
        if (searchInput.value.trim() !== "") {
            setMobileBottomNavActive("mobile-nav-search");
        } else {
            setMobileBottomNavActive("mobile-nav-home");
        }
    });

    clearSearchBtn.addEventListener("click", () => {
        setMobileBottomNavActive("mobile-nav-home");
    });

    if (mobNavMenu) {
        mobNavMenu.onclick = (e) => {
            e.preventDefault();
            if (!activeProfile) return;
            
            // Actualizar avatar y nombre del bottom sheet
            const sheetAvatar = document.getElementById("bottom-sheet-profile-avatar");
            const sheetName = document.getElementById("bottom-sheet-profile-name");
            if (sheetAvatar) {
                setAvatarOnElement(sheetAvatar, activeProfile, "nav");
            }
            if (sheetName) {
                sheetName.innerText = activeProfile.name;
            }

            setMobileBottomNavActive("mobile-nav-menu");
            bottomSheetMenu.classList.remove("hidden");
        };
    }

    const closeBottomSheet = () => {
        if (bottomSheetMenu) {
            bottomSheetMenu.classList.add("hidden");
        }
        // Restaurar estado activo de la barra inferior
        if (searchInput.value.trim() !== "") {
            setMobileBottomNavActive("mobile-nav-search");
        } else {
            setMobileBottomNavActive("mobile-nav-home");
        }
    };

    if (bottomSheetBackdrop) bottomSheetBackdrop.onclick = closeBottomSheet;
    if (bottomSheetClose) bottomSheetClose.onclick = closeBottomSheet;

    if (bottomSheetSwitchProfile) {
        bottomSheetSwitchProfile.onclick = (e) => {
            e.preventDefault();
            closeBottomSheet();
            
            // Ir a pantalla de perfiles (cambiar usuario)
            mainDashboard.classList.add("hidden");
            mainDashboard.classList.remove("active");
            profileScreen.classList.remove("hidden");
            profileScreen.classList.add("active");
            renderProfilesScreen();
        };
    }

    if (bottomSheetMyList) {
        bottomSheetMyList.onclick = (e) => {
            e.preventDefault();
            closeBottomSheet();
            
            // Simular click en enlace "Mi Lista"
            const myListLink = document.querySelector('.mobile-menu-link[data-target="my-list"]');
            if (myListLink) {
                myListLink.click();
            } else {
                // Navegar directo si no se encuentra
                const allVideos = getAllVideos();
                const favoriteVideos = allVideos.filter(v => activeProfile.favorites.includes(v.id));
                mainContent.innerHTML = "";
                if (favoriteVideos.length === 0) {
                    const row = document.createElement("div");
                    row.className = "video-row";
                    row.innerHTML = `
                        <h2 class="row-title"><i data-lucide="check-circle"></i> Mi Lista</h2>
                        <div class="row-empty-message">
                            No has agregado ningún contenido a tu lista todavía. Explora el catálogo y presiona el botón (+) para agregarlo.
                        </div>
                    `;
                    mainContent.appendChild(row);
                    lucide.createIcons();
                } else {
                    createVideoRow("Mi Lista", favoriteVideos, "check-circle");
                }
            }
        };
    }

    if (bottomSheetAddVideo) {
        bottomSheetAddVideo.onclick = (e) => {
            e.preventDefault();
            closeBottomSheet();
            // Simular click en Añadir Película del menú móvil
            if (mobileNavAddSidebar) {
                mobileNavAddSidebar.click();
            } else if (navAddVideo) {
                navAddVideo.click();
            }
        };
    }

    if (bottomSheetLogout) {
        bottomSheetLogout.onclick = (e) => {
            e.preventDefault();
            closeBottomSheet();
            // Simular click en Cerrar Sesión
            if (profileLogoutLink) {
                profileLogoutLink.click();
            } else if (dropdownLogoutApp) {
                dropdownLogoutApp.click();
            }
        };
    }

    // Eventos de la Ruleta (Sorpréndeme)
    if (navRandomVideo) {
        navRandomVideo.onclick = (e) => {
            e.preventDefault();
            openRouletteModal();
        };
    }
    if (mobileNavRandom) {
        mobileNavRandom.onclick = (e) => {
            e.preventDefault();
            openRouletteModal();
        };
    }
    if (bottomSheetRandom) {
        bottomSheetRandom.onclick = (e) => {
            e.preventDefault();
            closeBottomSheet();
            openRouletteModal();
        };
    }
    if (rouletteCloseBtn) rouletteCloseBtn.onclick = closeRouletteModal;
    if (rouletteBackdrop) rouletteBackdrop.onclick = closeRouletteModal;
    if (rouletteSpinBtn) rouletteSpinBtn.onclick = spinRoulette;
}

// ==========================================================================
// LÓGICA DE LA RULETA DE RECOMENDACIÓN (SORPRÉNDEME)
// ==========================================================================
let isRouletteSpinning = false;
let rouletteTrackItems = [];

function openRouletteModal() {
    if (isRouletteSpinning) return;
    
    // Ocultar resultados previos
    rouletteResultContainer.classList.add("hidden");
    rouletteTrack.style.transition = "none";
    rouletteTrack.style.transform = "translateX(0px)";
    rouletteTrack.innerHTML = "";
    
    // Obtener contenidos recomendables (filtrar canales de TV)
    const allVideos = getAllVideos().filter(v => v.platform !== "tv" && v.category !== "CanalTV");
    
    if (allVideos.length === 0) {
        alert("Aún no hay películas o series agregadas al catálogo para recomendar.");
        return;
    }
    
    // Habilitar botón de giro
    rouletteSpinBtn.disabled = false;
    
    // Generar pista de 40 tarjetas aleatorias
    rouletteTrackItems = [];
    for (let i = 0; i < 40; i++) {
        const randomVideo = allVideos[Math.floor(Math.random() * allVideos.length)];
        rouletteTrackItems.push(randomVideo);
        
        // Crear tarjeta HTML
        const card = document.createElement("div");
        card.className = "roulette-card";
        
        if (randomVideo.poster) {
            card.innerHTML = `<img src="${randomVideo.poster}" class="roulette-card-img" alt="${randomVideo.title}" loading="lazy" decoding="async" draggable="false">`;
        } else {
            card.innerHTML = `<div class="roulette-card-placeholder"><span>${randomVideo.title}</span></div>`;
        }
        
        rouletteTrack.appendChild(card);
    }
    
    rouletteModal.classList.remove("hidden");
    lucide.createIcons();
}

function closeRouletteModal() {
    if (isRouletteSpinning) return;
    rouletteModal.classList.add("hidden");
}

function spinRoulette() {
    if (isRouletteSpinning || rouletteTrackItems.length === 0) return;
    
    isRouletteSpinning = true;
    rouletteSpinBtn.disabled = true;
    rouletteResultContainer.classList.add("hidden");
    
    // Limpiar clases de candidatos previos
    const cards = rouletteTrack.querySelectorAll(".roulette-card");
    cards.forEach(c => c.classList.remove("selected-candidate"));
    
    // Reiniciar posición
    rouletteTrack.style.transition = "none";
    rouletteTrack.style.transform = "translateX(0px)";
    
    // Forzar reflow del navegador
    rouletteTrack.offsetHeight;
    
    const viewportWidth = rouletteViewport.offsetWidth;
    
    // Elegir índice ganador (ej. entre 28 y 34)
    const winningIndex = Math.floor(Math.random() * 7) + 28;
    const winningVideo = rouletteTrackItems[winningIndex];
    
    // El ancho de cada tarjeta es 110px de ancho + 12px de margen total (6px izquierda y 6px derecha) = 122px.
    // El centro del viewport es viewportWidth / 2.
    // La posición de la tarjeta ganadora es winningIndex * 122px, y el centro de esa tarjeta está a 61px adicionales.
    const cardStep = 122;
    const cardCenterOffset = 61;
    const targetX = (viewportWidth / 2) - ((winningIndex * cardStep) + cardCenterOffset);
    
    // Aplicar animación con easing-out usando cubic-bezier
    rouletteTrack.style.transition = "transform 4s cubic-bezier(0.15, 0.85, 0.35, 1)";
    rouletteTrack.style.transform = `translateX(${targetX}px)`;
    
    // Simular un temporizador para cuando se detenga
    setTimeout(() => {
        // Marcar la tarjeta seleccionada
        const winningCard = cards[winningIndex];
        if (winningCard) {
            winningCard.classList.add("selected-candidate");
        }
        
        // Rellenar los detalles del resultado
        const resultPosterImg = document.getElementById("result-poster");
        if (resultPosterImg) {
            if (winningVideo.poster) {
                resultPosterImg.src = winningVideo.poster;
                resultPosterImg.classList.remove("hidden");
            } else {
                resultPosterImg.src = "";
                resultPosterImg.classList.add("hidden");
            }
        }
        
        const resTitle = document.getElementById("result-title");
        if (resTitle) resTitle.innerText = winningVideo.title;
        
        const resYear = document.getElementById("result-year");
        if (resYear) resYear.innerText = winningVideo.year;
        
        const resCategory = document.getElementById("result-category");
        if (resCategory) {
            resCategory.innerText = GENDER_NAMES[winningVideo.category] || winningVideo.category;
        }
        
        const resDuration = document.getElementById("result-duration");
        if (resDuration) resDuration.innerText = winningVideo.duration;
        
        const resDesc = document.getElementById("result-description");
        if (resDesc) resDesc.innerText = winningVideo.description || "Sin sinopsis disponible.";
        
        // Configurar botones de acción
        const resPlayBtn = document.getElementById("result-play-btn");
        if (resPlayBtn) {
            resPlayBtn.onclick = () => {
                closeRouletteModal();
                playVideo(winningVideo);
            };
        }
        
        const resInfoBtn = document.getElementById("result-info-btn");
        if (resInfoBtn) {
            resInfoBtn.onclick = () => {
                closeRouletteModal();
                openDetailsModal(winningVideo);
            };
        }
        
        // Mostrar contenedor del resultado
        rouletteResultContainer.classList.remove("hidden");
        
        // Reactivar controles
        isRouletteSpinning = false;
        rouletteSpinBtn.disabled = false;
        
        lucide.createIcons();
    }, 4100); // Dar un margen para que se note la desaceleración final
}

// ==========================================================================
// SECCIÓN DE CONTENIDOS RECIENTES (TOP 5)
// ==========================================================================

function getVideoTimestamp(video) {
    if (!video || !video.id) return 0;
    const idStr = String(video.id);
    if (idStr.startsWith("cust_")) {
        const ts = parseInt(idStr.replace("cust_", ""));
        return isNaN(ts) ? 0 : ts;
    }
    const ts = parseInt(idStr);
    return isNaN(ts) ? 0 : ts;
}

function renderTop5Row() {
    let topVideos = getAllVideos();
    
    // Si estamos en un canal específico, filtrar por ese canal
    if (currentPlatformFilter !== "all") {
        topVideos = topVideos.filter(v => v.platform === currentPlatformFilter);
    }
    
    // Si no hay videos, no mostrar nada
    if (topVideos.length === 0) return;
    
    // Ordenar por fecha de agregación descendente (los más nuevos primero)
    const sorted = [...topVideos].map((v, idx) => ({ video: v, index: idx }))
        .sort((a, b) => {
            const tsA = getVideoTimestamp(a.video);
            const tsB = getVideoTimestamp(b.video);
            if (tsA !== tsB) {
                return tsB - tsA; // El más reciente primero
            }
            return b.index - a.index; // Fallback al orden en el array (el último agregado al final)
        });
        
    const top5 = sorted.slice(0, 5).map(item => item.video);
    
    // Crear el elemento de sección
    const section = document.createElement("section");
    section.className = "top5-section";
    section.id = "recently-added-section";
    
    section.innerHTML = `
        <h2 class="row-title">
            <i data-lucide="sparkles"></i> Recién Agregados: TOP 5
        </h2>
    `;
    
    const container = document.createElement("div");
    container.className = "top5-section-container";
    
    // Destacado (Item #1, más grande en móvil)
    const featuredDiv = document.createElement("div");
    featuredDiv.className = "top5-featured";
    featuredDiv.appendChild(createTop5Card(top5[0], 1));
    container.appendChild(featuredDiv);
    
    // Carrusel para los restantes (Items 2-5)
    if (top5.length > 1) {
        const carouselDiv = document.createElement("div");
        carouselDiv.className = "top5-carousel";
        for (let i = 1; i < top5.length; i++) {
            carouselDiv.appendChild(createTop5Card(top5[i], i + 1));
        }
        container.appendChild(carouselDiv);
    }
    
    section.appendChild(container);
    mainContent.appendChild(section);
}

function createTop5Card(video, rank) {
    const wrapper = document.createElement("div");
    wrapper.className = "top5-card-wrapper";
    
    // Número del TOP
    const numberDiv = document.createElement("div");
    numberDiv.className = "top5-number";
    numberDiv.innerText = rank;
    wrapper.appendChild(numberDiv);
    
    // Tarjeta contenedora
    const card = document.createElement("div");
    card.className = "top5-card";
    
    // Renderizar Póster
    let posterHTML = "";
    if (video.poster) {
        posterHTML = `<img src="${video.poster}" class="card-poster" alt="${video.title}" loading="lazy" decoding="async">`;
    } else {
        posterHTML = `
            <div class="card-gradient-bg" style="background: linear-gradient(135deg, ${getRandomHexColor()}, #1e293b)">
                <span>${video.title}</span>
            </div>
        `;
    }
    
    const isFav = activeProfile.favorites.includes(video.id);
    const isWatchedVideo = isWatched(video.id);
    
    let watchedBadgeHTML = "";
    if (isWatchedVideo) {
        watchedBadgeHTML = `
            <div class="card-watched-badge" title="Visto">
                <i data-lucide="eye"></i>
            </div>
        `;
    }
    
    let progressBarHTML = "";
    if (video.progress !== undefined && video.progress > 0) {
        const percent = Math.min(Math.max(video.progress * 100, 2), 100);
        progressBarHTML = `
            <div class="card-progress-bar">
                <div class="card-progress-fill" style="width: ${percent}%"></div>
            </div>
        `;
    }
    
    card.innerHTML = `
        ${posterHTML}
        ${progressBarHTML}
        ${watchedBadgeHTML}
        <div class="card-overlay">
            <div class="card-title">${video.title}</div>
            <div class="card-meta">
                <span class="match">${video.match || 90}% Coincidencia</span>
                <span>${video.year}</span>
                <span>${video.duration}</span>
            </div>
            <div class="card-controls">
                <button class="card-ctrl-btn play-card-btn" title="Reproducir Tráiler">
                    <i data-lucide="play"></i>
                </button>
                <button class="card-ctrl-btn fav-card-btn ${isFav ? 'active-favorite' : ''}" title="${isFav ? 'Quitar de Mi Lista' : 'Añadir a Mi Lista'}">
                    <i data-lucide="${isFav ? 'check' : 'plus'}"></i>
                </button>
                <button class="card-ctrl-btn info-card-btn" title="Más Información">
                    <i data-lucide="chevron-down"></i>
                </button>
            </div>
        </div>
    `;
    
    // Eventos
    card.querySelector(".play-card-btn").onclick = (e) => {
        e.stopPropagation();
        playVideo(video);
    };
    
    card.querySelector(".fav-card-btn").onclick = (e) => {
        e.stopPropagation();
        toggleFavorite(video.id);
    };
    
    card.querySelector(".info-card-btn").onclick = (e) => {
        e.stopPropagation();
        openDetailsModal(video);
    };
    
    card.onclick = () => openDetailsModal(video);
    
    wrapper.appendChild(card);
    return wrapper;
}

document.addEventListener("DOMContentLoaded", initApp);
