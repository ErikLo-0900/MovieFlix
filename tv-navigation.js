// ============================================================================
// MOVIEFLIX - TV / TV BOX REMOTE NAVIGATION (D-PAD) & PERFORMANCE MODE
// ============================================================================
(function () {
    const FOCUSABLE_SELECTOR = [
        ".video-card",
        ".profile-card",
        ".nav-link",
        ".channel-card",
        ".episode-card",
        ".similar-card",
        ".btn",
        ".btn-round",
        ".profile-btn",
        ".modal-close-btn",
        ".player-ctrl-btn",
        ".login-btn",
        "button:not([disabled])",
        "a[href]"
    ].join(",");

    function detectTVDevice() {
        const ua = (navigator.userAgent || "").toLowerCase();
        const isTVUA = /smart-tv|smarttv|googletv|android tv|aftb|aftt|aftm|afts|bravia|tizen|web0s|webos|netcast|viera|aquos|hisense|tv box|mibx|shield/i.test(ua);
        if (isTVUA) {
            document.documentElement.classList.add("tv-mode");
            if (document.body) document.body.classList.add("tv-mode");
        }
    }

    function isElementVisible(el) {
        if (!el || el.offsetParent === null) return false;
        const style = window.getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") return false;
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
    }

    function getActiveContainer() {
        const modals = [
            "details-modal",
            "add-video-modal",
            "profile-modal",
            "roulette-modal",
            "video-player-screen"
        ];
        for (const id of modals) {
            const el = document.getElementById(id);
            if (el && !el.classList.contains("hidden") && isElementVisible(el)) {
                return el;
            }
        }
        const screens = ["login-screen", "profile-selector-screen", "main-dashboard"];
        for (const id of screens) {
            const el = document.getElementById(id);
            if (el && !el.classList.contains("hidden") && isElementVisible(el)) {
                return el;
            }
        }
        return document.body;
    }

    function makeElementsFocusable(root) {
        const scope = root && root.querySelectorAll ? root : document;
        const nodes = scope.querySelectorAll(FOCUSABLE_SELECTOR);
        nodes.forEach(el => {
            if (!el.hasAttribute("tabindex") && el.tagName !== "BUTTON" && el.tagName !== "A" && el.tagName !== "INPUT") {
                el.setAttribute("tabindex", "0");
            }
        });
    }

    function getCenter(rect) {
        return {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
        };
    }

    function findNextFocusable(current, direction) {
        const container = getActiveContainer();
        const candidates = Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR))
            .filter(el => el !== current && isElementVisible(el));

        if (candidates.length === 0) return null;

        if (!current || !container.contains(current) || !isElementVisible(current)) {
            return candidates[0];
        }

        const curRect = current.getBoundingClientRect();
        const curCenter = getCenter(curRect);
        let best = null;
        let bestScore = Infinity;

        for (const el of candidates) {
            const rect = el.getBoundingClientRect();
            const center = getCenter(rect);
            const dx = center.x - curCenter.x;
            const dy = center.y - curCenter.y;

            let inDirection = false;
            let primary = 0;
            let secondary = 0;

            if (direction === "ArrowRight") {
                inDirection = dx > 10;
                primary = dx;
                secondary = Math.abs(dy);
            } else if (direction === "ArrowLeft") {
                inDirection = dx < -10;
                primary = -dx;
                secondary = Math.abs(dy);
            } else if (direction === "ArrowDown") {
                inDirection = dy > 10;
                primary = dy;
                secondary = Math.abs(dx);
            } else if (direction === "ArrowUp") {
                inDirection = dy < -10;
                primary = -dy;
                secondary = Math.abs(dx);
            }

            if (!inDirection) continue;

            // Penalize off-axis elements so horizontal/vertical row navigation feels natural
            const score = primary + secondary * 2.5;
            if (score < bestScore) {
                bestScore = score;
                best = el;
            }
        }

        return best;
    }

    function handleBackAction() {
        const closeMap = [
            ["details-modal", "details-close-btn"],
            ["add-video-modal", "add-video-close-btn"],
            ["profile-modal", "profile-modal-close-btn"],
            ["roulette-modal", "roulette-close-btn"],
            ["video-player-screen", "player-back-btn"]
        ];
        for (const [screenId, closeBtnId] of closeMap) {
            const screen = document.getElementById(screenId);
            if (screen && !screen.classList.contains("hidden")) {
                const closeBtn = document.getElementById(closeBtnId);
                if (closeBtn) {
                    closeBtn.click();
                    return true;
                }
            }
        }
        return false;
    }

    function initTVNavigation() {
        detectTVDevice();
        makeElementsFocusable(document);

        const observer = new MutationObserver(mutations => {
            for (const m of mutations) {
                for (const node of m.addedNodes) {
                    if (node.nodeType === 1) {
                        makeElementsFocusable(node);
                    }
                }
            }
        });
        observer.observe(document.body, { childList: true, subtree: true });

        document.addEventListener("keydown", e => {
            const active = document.activeElement;
            const isInput = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT");

            if (e.key === "Escape" || (e.key === "Backspace" && !isInput)) {
                if (handleBackAction()) {
                    e.preventDefault();
                }
                return;
            }

            if (isInput) return;

            if (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "ArrowRight") {
                const next = findNextFocusable(active, e.key);
                if (next) {
                    e.preventDefault();
                    next.focus({ preventScroll: true });
                    next.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
                }
                return;
            }

            if (e.key === "Enter" && active && active.tagName !== "BUTTON" && active.tagName !== "A") {
                if (active.matches(FOCUSABLE_SELECTOR)) {
                    e.preventDefault();
                    active.click();
                }
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initTVNavigation);
    } else {
        initTVNavigation();
    }
})();
