// ============================================================================
// MOVIEFLIX - SUPABASE AUTH, ADMIN ROLE & WATCH HISTORY SYNC
// ============================================================================
(function () {
    const SUPABASE_URL = "https://fjzaanqgksfvvkwnairp.supabase.co";
    const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqemFhbnFna3NmdnZrd25haXJwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0NTg0MTUsImV4cCI6MjExMzAzNDQxNX0.o4E10S6Qs7OYMYNqNxu5brXsnR61NtO5CIitRdZ3U_k";

    if (!window.supabase || !window.supabase.createClient) {
        console.warn("Supabase SDK no cargado.");
        return;
    }

    const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    window.supabaseClient = sb;

    let currentUser = null;
    let isSyncingFromCloud = false;

    function isUuid(val) {
        return typeof val === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val);
    }

    window.getSupabaseUser = function () {
        return currentUser;
    };

    window.isSupabaseAdmin = function () {
        if (!currentUser) return false;
        const appMeta = currentUser.app_metadata || {};
        const userMeta = currentUser.user_metadata || {};
        return appMeta.role === "admin" || userMeta.role === "admin" || appMeta.is_admin === true || userMeta.is_admin === true;
    };

    window.updateAdminButtonsVisibility = function () {
        const isAdmin = window.isSupabaseAdmin();
        const adminIds = [
            "nav-add-video",
            "mobile-nav-add-sidebar",
            "bottom-sheet-add-video",
            "details-edit-btn",
            "details-delete-btn"
        ];
        adminIds.forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            if (isAdmin) {
                el.classList.remove("hidden");
                el.style.display = "";
            } else {
                el.classList.add("hidden");
                el.style.display = "none";
            }
        });
    };

    window.supabaseSignIn = async function (email, password) {
        const { data, error } = await sb.auth.signInWithPassword({ email, password });
        if (error) {
            return { user: null, error };
        }
        currentUser = data.user;
        window.updateAdminButtonsVisibility();
        await loadFromSupabase(currentUser);
        return { user: currentUser, error: null };
    };

    window.supabaseSignOut = async function () {
        await sb.auth.signOut();
        currentUser = null;
        if (typeof window.profiles !== "undefined") {
            window.profiles = [];
        }
        localStorage.removeItem("movieflix_profiles");
        window.updateAdminButtonsVisibility();
    };

    async function loadFromSupabase(user) {
        if (!user) return;
        isSyncingFromCloud = true;
        try {
            const { data: cloudProfiles, error: pErr } = await sb
                .from("profiles")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", { ascending: true });

            if (pErr) {
                console.warn("Error cargando perfiles de Supabase:", pErr);
                return;
            }

            const { data: cloudHistory, error: hErr } = await sb
                .from("watch_history")
                .select("*")
                .eq("user_id", user.id)
                .order("updated_at", { ascending: false });

            if (hErr) {
                console.warn("Error cargando historial de Supabase:", hErr);
            }

            if (cloudProfiles && cloudProfiles.length > 0 && typeof window.profiles !== "undefined") {
                const historyByProfile = {};
                (cloudHistory || []).forEach(h => {
                    if (!historyByProfile[h.profile_id]) historyByProfile[h.profile_id] = [];
                    historyByProfile[h.profile_id].push({
                        id: h.video_id,
                        episodeId: h.episode_id || undefined,
                        progress: h.progress || 0,
                        currentTime: h.current_time_sec || 0,
                        duration: h.duration_sec || 0,
                        updatedAt: h.updated_at
                    });
                });

                window.profiles = cloudProfiles.slice(0, 1).map(p => ({
                    id: p.id,
                    name: p.name,
                    color: p.color || "purple",
                    avatarType: p.avatar_type || "color",
                    avatarValue: p.avatar_value || p.color || "purple",
                    favorites: Array.isArray(p.favorites) ? p.favorites : [],
                    watched: Array.isArray(p.watched) ? p.watched : [],
                    history: historyByProfile[p.id] || []
                }));

                localStorage.setItem("movieflix_profiles", JSON.stringify(window.profiles));
                if (typeof window.renderProfilesScreen === "function") window.renderProfilesScreen();
                if (typeof window.renderHome === "function") window.renderHome();
            } else {
                const meta = user.user_metadata || {};
                const defaultName = meta.full_name || meta.name || (user.email ? user.email.split("@")[0] : "Usuario");
                window.profiles = [{
                    id: "profile_" + Date.now(),
                    name: defaultName,
                    color: "purple",
                    avatarType: "color",
                    avatarValue: "purple",
                    favorites: [],
                    watched: [],
                    history: []
                }];
                localStorage.setItem("movieflix_profiles", JSON.stringify(window.profiles));
                await window.syncProfilesToSupabase(window.profiles);
                if (typeof window.renderProfilesScreen === "function") window.renderProfilesScreen();
            }

            // Cargar catálogo global de películas y series desde Supabase
            const { data: cloudVideos, error: vErr } = await sb
                .from("catalog_videos")
                .select("video_id, data")
                .order("created_at", { ascending: true });

            if (vErr) {
                console.warn("Error cargando catálogo global de Supabase:", vErr);
            } else if (cloudVideos && cloudVideos.length > 0 && Array.isArray(window.customVideos)) {
                const byId = new Map(window.customVideos.map(v => [String(v.id), v]));
                cloudVideos.forEach(row => {
                    if (row.data && !row.data._deleted) {
                        byId.set(String(row.video_id), row.data);
                    }
                });
                window.customVideos = Array.from(byId.values());
                if (typeof window.renderVideoRows === "function") window.renderVideoRows();
                if (typeof window.setupHeroBanner === "function") window.setupHeroBanner();
            }
        } finally {
            isSyncingFromCloud = false;
        }
    }

    window.syncProfilesToSupabase = async function (profilesList) {
        if (!currentUser || isSyncingFromCloud || !Array.isArray(profilesList)) return;

        // Obtener perfiles existentes en Supabase para evitar duplicados por nombre cuando el id local no es UUID
        const { data: existingProfiles } = await sb
            .from("profiles")
            .select("id, name")
            .eq("user_id", currentUser.id);

        const existingByName = new Map();
        if (Array.isArray(existingProfiles)) {
            existingProfiles.forEach(ep => {
                if (ep && ep.name) {
                    existingByName.set(ep.name.trim().toLowerCase(), ep.id);
                }
            });
        }

        for (const p of profilesList) {
            const profileName = (p.name || "Usuario").trim();
            const payload = {
                user_id: currentUser.id,
                name: profileName,
                color: p.color || "purple",
                avatar_type: p.avatarType || "color",
                avatar_value: p.avatarValue || p.color || "purple",
                favorites: p.favorites || [],
                watched: p.watched || [],
                updated_at: new Date().toISOString()
            };
            if (isUuid(p.id)) {
                payload.id = p.id;
            } else if (existingByName.has(profileName.toLowerCase())) {
                const matchedId = existingByName.get(profileName.toLowerCase());
                payload.id = matchedId;
                p.id = matchedId;
            }

            const { data: savedProfile, error: pErr } = await sb
                .from("profiles")
                .upsert(payload)
                .select("id")
                .single();

            if (pErr) {
                console.warn("Error sincronizando perfil:", pErr);
                continue;
            }

            if (savedProfile && savedProfile.id && !isUuid(p.id)) {
                p.id = savedProfile.id;
                existingByName.set(profileName.toLowerCase(), savedProfile.id);
            }

            const profileId = savedProfile ? savedProfile.id : p.id;
            if (isUuid(profileId) && Array.isArray(p.history) && p.history.length > 0) {
                const historyRows = p.history.map(h => ({
                    user_id: currentUser.id,
                    profile_id: profileId,
                    video_id: String(h.id),
                    episode_id: h.episodeId ? String(h.episodeId) : null,
                    progress: Number(h.progress || 0),
                    current_time_sec: Number(h.currentTime || 0),
                    duration_sec: Number(h.duration || 0),
                    updated_at: h.updatedAt || new Date().toISOString()
                }));

                const { error: hErr } = await sb
                    .from("watch_history")
                    .upsert(historyRows, { onConflict: "user_id,profile_id,video_id" });

                if (hErr) {
                    console.warn("Error sincronizando historial:", hErr);
                }
            }
        }
    };

    window.upsertCatalogVideoToSupabase = async function (video) {
        if (!currentUser || isSyncingFromCloud || !window.isSupabaseAdmin() || !video || video.id === undefined) return;

        const { error } = await sb
            .from("catalog_videos")
            .upsert({
                video_id: String(video.id),
                data: video,
                created_by: currentUser.id,
                updated_at: new Date().toISOString()
            }, { onConflict: "video_id" });

        if (error) {
            console.warn("Error guardando película/serie en catálogo global de Supabase:", error);
        }
    };

    window.deleteCatalogVideoFromSupabase = async function (videoId) {
        if (!currentUser || isSyncingFromCloud || !window.isSupabaseAdmin() || videoId === undefined) return;

        const { error } = await sb
            .from("catalog_videos")
            .delete()
            .eq("video_id", String(videoId));

        if (error) {
            console.warn("Error eliminando película/serie del catálogo global de Supabase:", error);
        }
    };

    window.syncCustomVideosToSupabase = async function (videosList) {
        if (!currentUser || isSyncingFromCloud || !window.isSupabaseAdmin() || !Array.isArray(videosList) || videosList.length === 0) return;

        const rows = videosList
            .filter(v => v && v.id !== undefined)
            .map(v => ({
                video_id: String(v.id),
                data: v,
                created_by: currentUser.id,
                updated_at: new Date().toISOString()
            }));

        if (rows.length === 0) return;

        const { error } = await sb
            .from("catalog_videos")
            .upsert(rows, { onConflict: "video_id" });

        if (error) {
            console.warn("Error sincronizando catálogo global en Supabase:", error);
        }
    };

    sb.auth.onAuthStateChange((_event, session) => {
        currentUser = session ? session.user : null;
        window.updateAdminButtonsVisibility();
        if (currentUser) {
            loadFromSupabase(currentUser);
        }
    });

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => window.updateAdminButtonsVisibility());
    } else {
        window.updateAdminButtonsVisibility();
    }
})();
