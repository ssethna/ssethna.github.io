(() => {
    const storageKey = "ssethna-theme";
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const toggle = document.getElementById("theme-toggle");

    const getSystemTheme = () => (mediaQuery.matches ? "dark" : "light");

    const getActiveTheme = () => {
        const attr = document.documentElement.dataset.theme;
        return attr === "light" || attr === "dark" ? attr : getSystemTheme();
    };

    const syncToggle = (theme) => {
        if (!toggle) return;
        const isDark = theme === "dark";
        const icon = toggle.querySelector(".theme-icon");
        const label = toggle.querySelector(".theme-label");

        toggle.setAttribute("aria-pressed", String(isDark));
        toggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
        if (icon) icon.textContent = isDark ? "☀" : "☾";
        if (label) label.textContent = isDark ? "Light" : "Dark";
    };

    const applyTheme = (theme, persist) => {
        document.documentElement.dataset.theme = theme;
        if (persist) {
            localStorage.setItem(storageKey, theme);
        }
        syncToggle(theme);
    };

    syncToggle(getActiveTheme());

    toggle?.addEventListener("click", () => {
        const next = getActiveTheme() === "dark" ? "light" : "dark";
        applyTheme(next, true);
    });

    mediaQuery.addEventListener("change", (event) => {
        if (localStorage.getItem(storageKey)) return;
        applyTheme(event.matches ? "dark" : "light", false);
    });
})();

