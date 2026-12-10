
/* =========================================
   VIRTUALBYTE OS 1.1
   Complete desktop + browser functionality
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const desktop = document.getElementById("desktop");

    if (!desktop) return;

    const $ = id => document.getElementById(id);

    /* =====================================
       1. COUNTRY AND TIMEZONE DATABASE
    ===================================== */

    const countryTimezones = {
        NL: [["Europe/Amsterdam", "Amsterdam"]],
        TR: [["Europe/Istanbul", "Istanbul"]],
        GB: [["Europe/London", "London"]],
        DE: [["Europe/Berlin", "Berlin"]],
        FR: [["Europe/Paris", "Paris"]],
        US: [
            ["America/New_York", "Eastern Time"],
            ["America/Chicago", "Central Time"],
            ["America/Denver", "Mountain Time"],
            ["America/Los_Angeles", "Pacific Time"],
            ["America/Anchorage", "Alaska"],
            ["Pacific/Honolulu", "Hawaii"],
            ["America/Phoenix", "Arizona"]
        ],
        CA: [
            ["America/St_Johns", "Newfoundland"],
            ["America/Halifax", "Atlantic"],
            ["America/Toronto", "Eastern"],
            ["America/Winnipeg", "Central"],
            ["America/Edmonton", "Mountain"],
            ["America/Vancouver", "Pacific"]
        ],
        BR: [
            ["America/Sao_Paulo", "Brasilia"],
            ["America/Manaus", "Manaus"],
            ["America/Rio_Branco", "Acre"]
        ],
        AU: [
            ["Australia/Sydney", "Sydney"],
            ["Australia/Melbourne", "Melbourne"],
            ["Australia/Brisbane", "Brisbane"],
            ["Australia/Adelaide", "Adelaide"],
            ["Australia/Perth", "Perth"],
            ["Australia/Darwin", "Darwin"]
        ],
        JP: [["Asia/Tokyo", "Tokyo"]],
        CN: [["Asia/Shanghai", "China Standard Time"]],
        IN: [["Asia/Kolkata", "India Standard Time"]],
        RU: [
            ["Europe/Moscow", "Moscow"],
            ["Asia/Yekaterinburg", "Yekaterinburg"],
            ["Asia/Novosibirsk", "Novosibirsk"],
            ["Asia/Vladivostok", "Vladivostok"],
            ["Asia/Kamchatka", "Kamchatka"]
        ],
        ZA: [["Africa/Johannesburg", "Johannesburg"]],
        AE: [["Asia/Dubai", "Dubai"]],
        SA: [["Asia/Riyadh", "Riyadh"]],
        SG: [["Asia/Singapore", "Singapore"]],
        NZ: [
            ["Pacific/Auckland", "Auckland"],
            ["Pacific/Chatham", "Chatham Islands"]
        ],
        MX: [
            ["America/Mexico_City", "Mexico City"],
            ["America/Cancun", "Cancun"],
            ["America/Tijuana", "Tijuana"],
            ["America/Hermosillo", "Hermosillo"]
        ]
    };

    const countrySelect = $("countrySelect");
    const timezoneSelect = $("timezoneSelect");

    let vmCountry = "NL";
    let vmTimezone = "Europe/Amsterdam";

    function populateTimezones(country, preferredTimezone) {
        if (!timezoneSelect) return;

        const zones = countryTimezones[country] || [];

        timezoneSelect.innerHTML = "";

        zones.forEach(([zone, label]) => {
            const option = document.createElement("option");
            option.value = zone;
            option.textContent = label + " (" + zone + ")";
            timezoneSelect.appendChild(option);
        });

        const exists = zones.some(([zone]) => zone === preferredTimezone);

        timezoneSelect.value = exists
            ? preferredTimezone
            : zones[0][0];

        vmTimezone = timezoneSelect.value;
    }

    function saveRegion() {
        try {
            localStorage.setItem("vbCountry", vmCountry);
            localStorage.setItem("vbTimezone", vmTimezone);
        } catch (error) {
            console.warn("Could not save region settings.");
        }
    }

    function loadRegion() {
        try {
            const savedCountry = localStorage.getItem("vbCountry");
            const savedTimezone = localStorage.getItem("vbTimezone");

            if (savedCountry && countryTimezones[savedCountry]) {
                vmCountry = savedCountry;
            }

            populateTimezones(vmCountry, savedTimezone);

            if (countrySelect) {
                countrySelect.value = vmCountry;
            }
        } catch (error) {
            vmCountry = "NL";
            populateTimezones(vmCountry);
        }
    }

    if (countrySelect) {
        countrySelect.addEventListener("change", () => {
            vmCountry = countrySelect.value;
            populateTimezones(vmCountry);
            saveRegion();
            updateClock();
            renderCalendar();
            updateTaskbarRegion();
        });
    }

    if (timezoneSelect) {
        timezoneSelect.addEventListener("change", () => {
            vmTimezone = timezoneSelect.value;
            saveRegion();
            updateClock();
            renderCalendar();
        });
    }

    function getVMDateParts() {
        const parts = new Intl.DateTimeFormat("en-GB", {
            timeZone: vmTimezone,
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).formatToParts(new Date());

        const result = {};

        parts.forEach(part => {
            result[part.type] = part.value;
        });

        return {
            year: Number(result.year),
            month: Number(result.month),
            day: Number(result.day)
        };
    }

    /* =====================================
       2. LIVE VM CLOCK
    ===================================== */

    function updateClock() {
        try {
            const now = new Date();

            const time = new Intl.DateTimeFormat("en-GB", {
                timeZone: vmTimezone,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            }).format(now);

            const shortTime = new Intl.DateTimeFormat("en-GB", {
                timeZone: vmTimezone,
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            }).format(now);

            const date = new Intl.DateTimeFormat("en-GB", {
                timeZone: vmTimezone,
                weekday: "long",
                day: "2-digit",
                month: "long",
                year: "numeric"
            }).format(now);

            const shortDate = new Intl.DateTimeFormat("en-GB", {
                timeZone: vmTimezone,
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
            }).format(now);

            if ($("taskbarTime")) $("taskbarTime").textContent = shortTime;
            if ($("taskbarDate")) $("taskbarDate").textContent = shortDate;
            if ($("settingsClock")) $("settingsClock").textContent = time;
            if ($("settingsDate")) $("settingsDate").textContent = date;

            updateTaskbarRegion();
        } catch (error) {
            if ($("taskbarTime")) $("taskbarTime").textContent = "--:--";
            if ($("settingsClock")) $("settingsClock").textContent = "Timezone error";
        }
    }

    function updateTaskbarRegion() {
        if ($("taskbarRegion")) {
            $("taskbarRegion").textContent = vmCountry;
        }
    }

    loadRegion();
    updateClock();
    setInterval(updateClock, 1000);

    /* =====================================
       3. WINDOW MANAGEMENT
    ===================================== */

    const appNames = {
        computer: "My Computer",
        notepad: "Notepad",
        calculator: "Calculator",
        settings: "Settings",
        calendar: "Calendar",
        browser: "Browser"
    };

    let highestZIndex = 20;

    function getWindow(app) {
        return $("window-" + app);
    }

    function focusWindow(win) {
        if (!win) return;

        highestZIndex++;
        win.style.zIndex = highestZIndex;

        document.querySelectorAll(".taskbar-app").forEach(button => {
            button.classList.toggle(
                "selected",
                button.dataset.app === win.id.replace("window-", "")
            );
        });
    }

    function openApp(app) {
        const win = getWindow(app);

        if (!win) return;

        win.classList.add("active");
        win.classList.remove("minimized");

        focusWindow(win);
        updateTaskbar();

        if ($("startMenu")) {
            $("startMenu").classList.remove("open");
        }

        if (app === "calendar") {
            renderCalendar();
        }

        if (app === "settings") {
            updateClock();
        }

        if (app === "browser") {
            initializeBrowser();
        }
    }

    function closeApp(app) {
        const win = getWindow(app);

        if (!win) return;

        win.classList.remove("active", "minimized", "maximized");
        win.style.left = "";
        win.style.top = "";
        win.style.width = "";
        win.style.height = "";
        win.style.transform = "";

        updateTaskbar();
    }

    function minimizeApp(app) {
        const win = getWindow(app);

        if (!win) return;

        win.classList.remove("active");
        win.classList.add("minimized");

        updateTaskbar();
    }

    function toggleMaximize(win) {
        if (!win) return;
        win.classList.toggle("maximized");
    }

    document.querySelectorAll("[data-app]").forEach(button => {
        button.addEventListener("click", () => {
            openApp(button.dataset.app);
        });

        if (button.classList.contains("desktop-icon")) {
            button.addEventListener("dblclick", () => {
                openApp(button.dataset.app);
            });

            button.addEventListener("click", event => {
                if (event.detail === 1) {
                    document.querySelectorAll(".desktop-icon").forEach(icon => {
                        icon.classList.remove("icon-selected");
                    });

                    button.classList.add("icon-selected");
                }
            });
        }
    });

    document.querySelectorAll(".window").forEach(win => {
        const titlebar = win.querySelector(".window-titlebar");

        if (titlebar) {
            titlebar.addEventListener("mousedown", event => {
                if (event.target.closest(".window-controls")) return;
                if (win.classList.contains("maximized")) return;

                focusWindow(win);

                const rect = win.getBoundingClientRect();
                const offsetX = event.clientX - rect.left;
                const offsetY = event.clientY - rect.top;

                win.style.transform = "none";
                win.style.left = rect.left + "px";
                win.style.top = rect.top + "px";

                function moveWindow(moveEvent) {
                    const maxX = window.innerWidth - 80;
                    const maxY = window.innerHeight - 80;

                    const x = Math.max(
                        0,
                        Math.min(moveEvent.clientX - offsetX, maxX)
                    );

                    const y = Math.max(
                        0,
                        Math.min(moveEvent.clientY - offsetY, maxY)
                    );

                    win.style.left = x + "px";
                    win.style.top = y + "px";
                }

                function stopMoving() {
                    document.removeEventListener("mousemove", moveWindow);
                    document.removeEventListener("mouseup", stopMoving);
                }

                document.addEventListener("mousemove", moveWindow);
                document.addEventListener("mouseup", stopMoving);
            });
        }

        win.addEventListener("mousedown", () => focusWindow(win));
    });

    document.querySelectorAll(".window-controls button").forEach(button => {
        button.addEventListener("click", () => {
            const win = button.closest(".window");
            const app = win.id.replace("window-", "");
            const action = button.dataset.action;

            if (action === "close") closeApp(app);
            if (action === "minimize") minimizeApp(app);
            if (action === "maximize") toggleMaximize(win);
        });
    });

    /* =====================================
       4. TASKBAR AND START MENU
    ===================================== */

    function updateTaskbar() {
        const container = $("taskbarApps");
        if (!container) return;

        container.innerHTML = "";

        Object.keys(appNames).forEach(app => {
            const win = getWindow(app);

            if (!win || (
                !win.classList.contains("active") &&
                !win.classList.contains("minimized")
            )) {
                return;
            }

            const button = document.createElement("button");
            button.className = "taskbar-app";
            button.textContent = appNames[app];
            button.dataset.app = app;

            if (win.classList.contains("active")) {
                button.classList.add("selected");
            }

            button.addEventListener("click", () => {
                if (win.classList.contains("active")) {
                    minimizeApp(app);
                } else {
                    openApp(app);
                }
            });

            container.appendChild(button);
        });
    }

    if ($("startButton")) {
        $("startButton").addEventListener("click", () => {
            $("startMenu").classList.toggle("open");
        });
    }

    document.addEventListener("mousedown", event => {
        if (
            $("startMenu") &&
            $("startButton") &&
            !$("startMenu").contains(event.target) &&
            !$("startButton").contains(event.target)
        ) {
            $("startMenu").classList.remove("open");
        }
    });

    if ($("startSearch")) {
        $("startSearch").addEventListener("input", () => {
            const query = $("startSearch").value.toLowerCase();

            document.querySelectorAll(".start-apps button").forEach(button => {
                button.style.display = button.textContent
                    .toLowerCase()
                    .includes(query) ? "" : "none";
            });
        });
    }

    if ($("taskbarClock")) {
        $("taskbarClock").addEventListener("click", () => {
            openApp("calendar");
        });
    }

    /* =====================================
       5. NOTEPAD
    ===================================== */

    const notepad = $("notepadText");
    const notepadStatus = $("notepadStatus");

    if (notepad) {
        try {
            notepad.value = localStorage.getItem("vbNotepad") || "";
        } catch (error) {
            notepad.value = "";
        }

        notepad.addEventListener("input", () => {
            if (notepadStatus) {
                notepadStatus.textContent = "Unsaved changes";
            }
        });

        if ($("notepadSave")) {
            $("notepadSave").addEventListener("click", () => {
                try {
                    localStorage.setItem("vbNotepad", notepad.value);
                    if (notepadStatus) notepadStatus.textContent = "Saved";
                } catch (error) {
                    if (notepadStatus) notepadStatus.textContent = "Could not save";
                }
            });
        }

        if ($("notepadNew")) {
            $("notepadNew").addEventListener("click", () => {
                if (
                    notepad.value.trim() &&
                    !confirm("Create a new document? Your current text will be cleared.")
                ) {
                    return;
                }

                notepad.value = "";
                if (notepadStatus) notepadStatus.textContent = "New document";
            });
        }
    }

    /* =====================================
       6. CALCULATOR
    ===================================== */

    const display = $("calculatorDisplay");
    let calculatorExpression = "";

    function updateCalculator() {
        if (display) {
            display.value = calculatorExpression || "0";
        }
    }

    function calculateExpression(expression) {
        const tokens = expression.match(
            /(?:\d+\.?\d*|\.\d+)|[+\-*/]/g
        );

        if (!tokens || tokens.join("") !== expression.replace(/\s/g, "")) {
            throw new Error("Invalid expression");
        }

        let position = 0;

        function parseNumber() {
            if (tokens[position] === "-") {
                position++;
                return -parseNumber();
            }

            const token = tokens[position++];

            if (!token || !/^(?:\d+\.?\d*|\.\d+)$/.test(token)) {
                throw new Error("Expected number");
            }

            return Number(token);
        }

        function parseTerm() {
            let value = parseNumber();

            while (
                tokens[position] === "*" ||
                tokens[position] === "/"
            ) {
                const operator = tokens[position++];
                const next = parseNumber();

                if (operator === "*") value *= next;
                if (operator === "/") value /= next;
            }

            return value;
        }

        function parseSum() {
            let value = parseTerm();

            while (
                tokens[position] === "+" ||
                tokens[position] === "-"
            ) {
                const operator = tokens[position++];
                const next = parseTerm();

                if (operator === "+") value += next;
                if (operator === "-") value -= next;
            }

            return value;
        }

        const result = parseSum();

        if (position !== tokens.length || !Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }

        return result;
    }

    document.querySelectorAll("[data-calc]").forEach(button => {
        button.addEventListener("click", () => {
            const value = button.dataset.calc;

            if (value === "clear") {
                calculatorExpression = "";
                updateCalculator();
                return;
            }

            if (value === "delete") {
                calculatorExpression = calculatorExpression.slice(0, -1);
                updateCalculator();
                return;
            }

            if (value === "equals") {
                try {
                    const result = calculateExpression(calculatorExpression);
                    calculatorExpression = String(
                        Number(result.toPrecision(12))
                    );
                } catch (error) {
                    calculatorExpression = "";
                    if (display) display.value = "Error";
                    return;
                }

                updateCalculator();
                return;
            }

            if (calculatorExpression.length < 40) {
                calculatorExpression += value;
            }

            updateCalculator();
        });
    });

    /* =====================================
       7. CALENDAR
    ===================================== */

    function renderCalendar() {
        const grid = $("calendarGrid");
        const title = $("calendarMonth");

        if (!grid || !title) return;

        const today = getVMDateParts();
        const year = today.year;
        const month = today.month - 1;

        const firstDay = new Date(Date.UTC(year, month, 1));
        const firstWeekday = firstDay.getUTCDay();

        const daysInMonth = new Date(
            Date.UTC(year, month + 1, 0)
        ).getUTCDate();

        title.textContent = new Intl.DateTimeFormat("en-GB", {
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        }).format(firstDay);

        grid.innerHTML = "";

        ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
            .forEach(day => {
                const cell = document.createElement("div");
                cell.className = "day-name";
                cell.textContent = day;
                grid.appendChild(cell);
            });

        for (let i = 0; i < firstWeekday; i++) {
            const empty = document.createElement("div");
            grid.appendChild(empty);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const cell = document.createElement("div");
            cell.textContent = day;

            if (day === today.day) {
                cell.className = "today";
            }

            grid.appendChild(cell);
        }
    }

    /* =====================================
       8. WALLPAPER
    ===================================== */

    const wallpaperSelect = $("wallpaperSelect");

    function setWallpaper(wallpaper) {
        const allowed = [
            "blue", "purple", "sunset", "dark", "green"
        ];

        if (!allowed.includes(wallpaper)) {
            wallpaper = "blue";
        }

        desktop.classList.remove(
            "wallpaper-blue",
            "wallpaper-purple",
            "wallpaper-sunset",
            "wallpaper-dark",
            "wallpaper-green"
        );

        desktop.classList.add("wallpaper-" + wallpaper);

        try {
            localStorage.setItem("vbWallpaper", wallpaper);
        } catch (error) {
            // Preferences can still work for this session.
        }

        if (wallpaperSelect) {
            wallpaperSelect.value = wallpaper;
        }
    }

    if (wallpaperSelect) {
        wallpaperSelect.addEventListener("change", () => {
            setWallpaper(wallpaperSelect.value);
        });
    }

    /* =====================================
       9. DARK WINDOW THEME
    ===================================== */

    const darkModeToggle = $("darkModeToggle");

    function setDarkMode(enabled) {
        desktop.classList.toggle("dark-windows", enabled);

        if (darkModeToggle) {
            darkModeToggle.checked = enabled;
        }

        try {
            localStorage.setItem("vbDarkMode", String(enabled));
        } catch (error) {
            // Ignore storage errors.
        }
    }

    if (darkModeToggle) {
        darkModeToggle.addEventListener("change", () => {
            setDarkMode(darkModeToggle.checked);
        });
    }

    /* =====================================
       10. SAVE AND RESTORE SETTINGS
    ===================================== */

    try {
        const savedWallpaper = localStorage.getItem("vbWallpaper");
        const savedDarkMode = localStorage.getItem("vbDarkMode");

        if (savedWallpaper) {
            setWallpaper(savedWallpaper);
        }

        if (savedDarkMode !== null) {
            setDarkMode(savedDarkMode === "true");
        }
    } catch (error) {
        setWallpaper("blue");
        setDarkMode(false);
    }

    /* =====================================
       11. BROWSER 1.1
    ===================================== */

    const browserAddress = $("browserAddress");
    const browserPages = $("browserPages");
    const browserTabsList = $("browserTabsList");

    const GOOGLE_HOME = "https://www.google.com/";
    const GOOGLE_EMBED = "https://www.google.com/webhp?igu=1";

    let browserInitialized = false;
    let browserTabs = [];
    let activeBrowserTab = null;
    let nextBrowserTabId = 1;

    function createBrowserTab(url = GOOGLE_HOME, frameUrl = GOOGLE_EMBED) {
        const tab = {
            id: nextBrowserTabId++,
            url,
            frameUrl,
            title: "Google",
            history: [],
            historyIndex: -1,
            iframe: null,
            tabElement: null
        };

        const pages = browserPages || $("window-browser");

        if (pages) {
            const iframe = document.createElement("iframe");
            iframe.className = "browser-frame";
            iframe.title = "VirtualByte Browser";
            iframe.referrerPolicy = "strict-origin-when-cross-origin";
            iframe.loading = "eager";

            tab.iframe = iframe;

            const pageContainer = browserPages || pages;
            pageContainer.appendChild(iframe);
        }

        browserTabs.push(tab);
        addTabButton(tab);
        switchBrowserTab(tab.id);

        if (url) {
            navigateBrowser(url, true, frameUrl);
        }

        return tab;
    }

    function addTabButton(tab) {
        if (!browserTabsList) return;

        const button = document.createElement("button");
        button.className = "browser-tab";
        button.type = "button";

        const title = document.createElement("span");
        title.className = "browser-tab-title";
        title.textContent = tab.title;

        const close = document.createElement("button");
        close.className = "browser-tab-close";
        close.type = "button";
        close.textContent = "×";
        close.setAttribute("aria-label", "Close tab");

        close.addEventListener("click", event => {
            event.stopPropagation();
            closeBrowserTab(tab.id);
        });

        button.appendChild(title);
        button.appendChild(close);

        button.addEventListener("click", () => {
            switchBrowserTab(tab.id);
        });

        tab.tabElement = button;
        browserTabsList.appendChild(button);
    }

    function updateBrowserTabTitle(tab) {
        if (!tab) return;

        if (tab.tabElement) {
            const title = tab.tabElement.querySelector(".browser-tab-title");
            if (title) title.textContent = tab.title;
        }
    }

    function getActiveBrowserTab() {
        return browserTabs.find(tab => tab.id === activeBrowserTab) || null;
    }

    function switchBrowserTab(id) {
        const tab = browserTabs.find(item => item.id === id);
        if (!tab) return;

        activeBrowserTab = id;

        browserTabs.forEach(item => {
            if (item.tabElement) {
                item.tabElement.classList.toggle("active", item.id === id);
            }

            if (item.iframe) {
                item.iframe.classList.toggle("active", item.id === id);
            }
        });

        if (browserAddress) {
            browserAddress.value = tab.url || "";
        }

        updateBrowserButtons();
        updateBrowserSecurity();
    }

    function closeBrowserTab(id) {
        const index = browserTabs.findIndex(tab => tab.id === id);
        if (index === -1) return;

        const tab = browserTabs[index];

        if (tab.iframe) tab.iframe.remove();
        if (tab.tabElement) tab.tabElement.remove();

        browserTabs.splice(index, 1);

        if (browserTabs.length === 0) {
            createBrowserTab();
            return;
        }

        if (activeBrowserTab === id) {
            const next = browserTabs[Math.max(0, index - 1)];
            switchBrowserTab(next.id);
        }
    }

    function updateBrowserButtons() {
        const tab = getActiveBrowserTab();

        const back = $("browserBack");
        const forward = $("browserForward");

        if (back) {
            back.disabled = !tab || tab.historyIndex <= 0;
        }

        if (forward) {
            forward.disabled = !tab ||
                tab.historyIndex >= tab.history.length - 1;
        }
    }

    function updateBrowserSecurity() {
        const icon = $("browserSecurity");
        if (!icon) return;

        const tab = getActiveBrowserTab();
        icon.textContent = tab && tab.url.startsWith("https://")
            ? "🔒"
            : "ⓘ";
    }

    function resolveBrowserAddress(value) {
        const input = value.trim();

        if (!input) return null;

        if (/^https?:\/\//i.test(input)) {
            return input;
        }

        if (
            /^(localhost|[\w-]+(\.[\w-]+)+)(:\d+)?(\/.*)?$/i.test(input)
        ) {
            return "https://" + input;
        }

        return "https://www.google.com/search?q=" +
            encodeURIComponent(input) + "&igu=1";
    }

    function navigateBrowser(url, addHistory = true, frameUrl = url) {
        const tab = getActiveBrowserTab();
        if (!tab || !url) return;

        tab.url = url;
        tab.frameUrl = frameUrl || url;
        tab.title = url === GOOGLE_HOME ? "Google" : getBrowserTitle(url);

        if (addHistory) {
            tab.history = tab.history.slice(0, tab.historyIndex + 1);
            tab.history.push({
                url: tab.url,
                frameUrl: tab.frameUrl
            });
            tab.historyIndex = tab.history.length - 1;
        }

        if (tab.iframe) {
            tab.iframe.src = tab.frameUrl;
        }

        if (browserAddress) {
            browserAddress.value = tab.url;
        }

        updateBrowserTabTitle(tab);
        updateBrowserButtons();
        updateBrowserSecurity();
    }

    function getBrowserTitle(url) {
        try {
            return new URL(url).hostname.replace(/^www\./, "") || "New Tab";
        } catch (error) {
            return "New Tab";
        }
    }

    function submitBrowserAddress() {
        if (!browserAddress) return;

        const url = resolveBrowserAddress(browserAddress.value);
        if (!url) return;

        navigateBrowser(url);
    }

    function browserBack() {
        const tab = getActiveBrowserTab();
        if (!tab || tab.historyIndex <= 0) return;

        tab.historyIndex--;

        const entry = tab.history[tab.historyIndex];
        navigateBrowser(entry.url, false, entry.frameUrl);
    }

    function browserForward() {
        const tab = getActiveBrowserTab();

        if (
            !tab ||
            tab.historyIndex >= tab.history.length - 1
        ) return;

        tab.historyIndex++;

        const entry = tab.history[tab.historyIndex];
        navigateBrowser(entry.url, false, entry.frameUrl);
    }

    function browserReload() {
        const tab = getActiveBrowserTab();
        if (!tab || !tab.iframe) return;

        const current = tab.frameUrl;
        tab.iframe.src = current;
    }

    function browserHome() {
        navigateBrowser(GOOGLE_HOME, true, GOOGLE_EMBED);
    }

    function browserExternal() {
        const tab = getActiveBrowserTab();
        if (!tab) return;

        window.open(tab.url, "_blank", "noopener,noreferrer");
    }

    function initializeBrowser() {
        if (browserInitialized) return;

        browserInitialized = true;

        if (browserPages && browserPages.querySelector(".browser-frame")) {
            browserPages.querySelectorAll(".browser-frame").forEach(frame => {
                frame.remove();
            });
        }

        if (browserTabsList) {
            browserTabsList.innerHTML = "";
        }

        createBrowserTab(GOOGLE_HOME, GOOGLE_EMBED);
    }

    if ($("browserAddressForm")) {
        $("browserAddressForm").addEventListener("submit", event => {
            event.preventDefault();
            submitBrowserAddress();
        });
    }

    if (browserAddress) {
        browserAddress.addEventListener("keydown", event => {
            if (event.key === "Enter") {
                event.preventDefault();
                submitBrowserAddress();
            }
        });
    }

    if ($("browserBack")) {
        $("browserBack").addEventListener("click", browserBack);
    }

    if ($("browserForward")) {
        $("browserForward").addEventListener("click", browserForward);
    }

    if ($("browserReload")) {
        $("browserReload").addEventListener("click", browserReload);
    }

    if ($("browserHome")) {
        $("browserHome").addEventListener("click", browserHome);
    }

    if ($("browserExternal")) {
        $("browserExternal").addEventListener("click", browserExternal);
    }

    if ($("browserNewTab")) {
        $("browserNewTab").addEventListener("click", () => {
            createBrowserTab(GOOGLE_HOME, GOOGLE_EMBED);
        });
    }

    /* =====================================
       12. POWER MENU
    ===================================== */

    if ($("startPower")) {
        $("startPower").addEventListener("click", () => {
            if ($("startMenu")) {
                $("startMenu").classList.remove("open");
            }

            if ($("powerScreen")) {
                $("powerScreen").classList.add("visible");
            }
        });
    }

    if ($("powerOnButton")) {
        $("powerOnButton").addEventListener("click", () => {
            $("powerScreen").classList.remove("visible");
            updateClock();
        });
    }

    /* =====================================
       13. INITIALIZATION
    ===================================== */

    updateTaskbar();
    updateClock();
    renderCalendar();

    console.log("VirtualByte OS 1.1 started.");
});
