/* =========================================
   VIRTUALBYTE WEBSITE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // -------------------------------------
    // DARK MODE — WEBSITE ONLY
    // -------------------------------------

    const themeToggle = document.getElementById("themeToggle");
    const root = document.documentElement;
    const THEME_KEY = "virtualbyte_theme";

    function applyTheme(theme) {
        const dark = theme === "dark";
        root.setAttribute("data-theme", dark ? "dark" : "light");

        if (themeToggle) {
            themeToggle.textContent = dark ? "☀️ Light" : "🌙 Dark";
            themeToggle.setAttribute(
                "aria-label",
                dark ? "Switch to light mode" : "Switch to dark mode"
            );
            themeToggle.setAttribute("aria-pressed", String(dark));
            themeToggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
        }
    }

    let savedTheme = null;

    try {
        savedTheme = localStorage.getItem(THEME_KEY);
    } catch (error) {}

    const initialTheme =
        savedTheme === "dark" || savedTheme === "light"
            ? savedTheme
            : (
                window.matchMedia &&
                window.matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light"
            );

    applyTheme(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextTheme =
                root.getAttribute("data-theme") === "dark" ? "light" : "dark";

            applyTheme(nextTheme);

            try {
                localStorage.setItem(THEME_KEY, nextTheme);
            } catch (error) {}
        });
    }

    // -------------------------------------
    // MOBILE NAVIGATION
    // -------------------------------------

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            mainNav.classList.toggle("open");
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("open");
            });
        });
    }

    // -------------------------------------
    // FOOTER YEAR
    // -------------------------------------

    const year = document.getElementById("currentYear");
    if (year) year.textContent = new Date().getFullYear();

    // -------------------------------------
    // PC BUILDER DATABASE
    // -------------------------------------

    const builder = document.querySelector(".pc-builder-v2");

    if (builder) {

        const parts = {
            cpu: [
                { id: "r5600", name: "AMD Ryzen 5 5600", socket: "AM4", watts: 65, integrated: false, price: 4200 },
                { id: "r5700x", name: "AMD Ryzen 7 5700X", socket: "AM4", watts: 65, integrated: false, price: 6500 },
                { id: "r7600", name: "AMD Ryzen 5 7600", socket: "AM5", watts: 65, integrated: true, price: 7500 },
                { id: "r7800x3d", name: "AMD Ryzen 7 7800X3D", socket: "AM5", watts: 120, integrated: true, price: 16500 },
                { id: "i512400f", name: "Intel Core i5-12400F", socket: "LGA1700", watts: 65, integrated: false, price: 5200 },
                { id: "i514600k", name: "Intel Core i5-14600K", socket: "LGA1700", watts: 125, integrated: true, price: 11500 }
            ],

            motherboard: [
                { id: "b550", name: "MSI B550M PRO-VDH", socket: "AM4", memory: "DDR4", form: "mATX", price: 4200 },
                { id: "b550a", name: "ASUS TUF Gaming B550-PLUS", socket: "AM4", memory: "DDR4", form: "ATX", price: 5700 },
                { id: "b650", name: "MSI PRO B650M-A WiFi", socket: "AM5", memory: "DDR5", form: "mATX", price: 6500 },
                { id: "b650a", name: "ASUS TUF Gaming B650-PLUS", socket: "AM5", memory: "DDR5", form: "ATX", price: 8200 },
                { id: "b760d4", name: "MSI PRO B760M-P DDR4", socket: "LGA1700", memory: "DDR4", form: "mATX", price: 4500 },
                { id: "b760d5", name: "MSI PRO B760-P DDR5", socket: "LGA1700", memory: "DDR5", form: "ATX", price: 6500 }
            ],

            ram: [
                { id: "d416", name: "16GB DDR4 3200MHz", memory: "DDR4", price: 1600 },
                { id: "d432", name: "32GB DDR4 3200MHz", memory: "DDR4", price: 2900 },
                { id: "d464", name: "64GB DDR4 3200MHz", memory: "DDR4", price: 5500 },
                { id: "d516", name: "16GB DDR5 5600MHz", memory: "DDR5", price: 2300 },
                { id: "d532", name: "32GB DDR5 6000MHz", memory: "DDR5", price: 3900 },
                { id: "d564", name: "64GB DDR5 6000MHz", memory: "DDR5", price: 7200 }
            ],

            gpu: [
                { id: "none", name: "Integrated / No dedicated GPU", price: 0, watts: 0 },
                { id: "rx7600", name: "AMD Radeon RX 7600 8GB", price: 10500, watts: 165 },
                { id: "rtx4060", name: "NVIDIA GeForce RTX 4060 8GB", price: 13500, watts: 115 },
                { id: "rx7800xt", name: "AMD Radeon RX 7800 XT 16GB", price: 23000, watts: 263 },
                { id: "rtx4070s", name: "NVIDIA GeForce RTX 4070 SUPER 12GB", price: 28500, watts: 220 }
            ],

            storage: [
                { id: "sata1", name: "1TB SATA SSD", price: 2400 },
                { id: "nvme1", name: "1TB NVMe SSD", price: 3000 },
                { id: "nvme2", name: "2TB NVMe SSD", price: 5200 },
                { id: "hdd2", name: "2TB HDD", price: 2200 }
            ],

            psu: [
                { id: "p450", name: "450W 80+ Bronze PSU", watts: 450, price: 1800 },
                { id: "p550", name: "550W 80+ Bronze PSU", watts: 550, price: 2300 },
                { id: "p650", name: "650W 80+ Bronze PSU", watts: 650, price: 2900 },
                { id: "p750", name: "750W 80+ Gold PSU", watts: 750, price: 4200 },
                { id: "p850", name: "850W 80+ Gold PSU", watts: 850, price: 5500 }
            ],

            case: [
                { id: "mcase", name: "Micro-ATX Case", form: "mATX", price: 2200 },
                { id: "atxcase", name: "ATX Mid Tower Case", form: "ATX", price: 3200 },
                { id: "fullcase", name: "Full Tower Case", form: "FULL", price: 5500 }
            ]
        };

        const categories = ["cpu", "motherboard", "ram", "gpu", "storage", "psu", "case"];
        const selects = {};

        categories.forEach(category => {
            selects[category] = document.getElementById("part-" + category);
        });

        const money = amount => new Intl.NumberFormat("tr-TR", {
            style: "currency",
            currency: "TRY",
            maximumFractionDigits: 0
        }).format(amount);

        function getPart(category) {
            const select = selects[category];
            if (!select || !select.value) return null;
            return parts[category].find(part => part.id === select.value) || null;
        }

        function fillSelect(category, items, selectedId = "") {
            const select = selects[category];
            select.innerHTML = "";

            const placeholder = document.createElement("option");
            placeholder.value = "";
            placeholder.textContent = "Choose a component...";
            select.appendChild(placeholder);

            items.forEach(part => {
                const option = document.createElement("option");
                option.value = part.id;
                option.textContent = part.name + " — " + money(part.price);
                select.appendChild(option);
            });

            if (selectedId && items.some(part => part.id === selectedId)) {
                select.value = selectedId;
            } else {
                select.value = "";
            }
        }

        // -------------------------------------
        // COMPATIBLE MOTHERBOARDS
        // -------------------------------------

        function updateMotherboards() {
            const cpu = getPart("cpu");
            const previousBoard = selects.motherboard.value;
            const availableBoards = cpu
                ? parts.motherboard.filter(board => board.socket === cpu.socket)
                : parts.motherboard;

            fillSelect("motherboard", availableBoards, previousBoard);
            updateRAM();
        }

        // -------------------------------------
        // COMPATIBLE RAM
        // -------------------------------------

        function updateRAM() {
            const board = getPart("motherboard");
            const previousRAM = selects.ram.value;
            const availableRAM = board
                ? parts.ram.filter(ram => ram.memory === board.memory)
                : parts.ram;

            fillSelect("ram", availableRAM, previousRAM);
        }

        // -------------------------------------
        // POWER ESTIMATION
        // -------------------------------------

        function getRecommendedPSU() {
            const cpu = getPart("cpu");
            const gpu = getPart("gpu");
            if (!cpu || !gpu) return null;

            const estimatedPower = cpu.watts + gpu.watts + 100;
            return Math.ceil(estimatedPower * 1.4 / 50) * 50;
        }

        // -------------------------------------
        // COMPATIBILITY CHECKER
        // -------------------------------------

        function addMessage(container, type, message) {
            const element = document.createElement("div");
            element.className = "compatibility-message " + type;
            element.textContent = message;
            container.appendChild(element);
        }

        function checkCompatibility() {
            const results = document.getElementById("compatibilityResults");
            results.innerHTML = "";

            const cpu = getPart("cpu");
            const board = getPart("motherboard");
            const ram = getPart("ram");
            const gpu = getPart("gpu");
            const psu = getPart("psu");
            const pcCase = getPart("case");

            let checks = 0;
            let problems = 0;

            if (!cpu || !board || !ram || !gpu || !psu || !pcCase) {
                addMessage(results, "neutral", "Choose your CPU, motherboard, RAM, GPU, PSU and case to complete the checks.");
            }

            if (cpu && board) {
                checks++;
                if (cpu.socket === board.socket) {
                    addMessage(results, "success", "CPU and motherboard sockets match: " + cpu.socket + ".");
                    addMessage(results, "warning", "Check the motherboard CPU support list and BIOS version before purchasing.");
                } else {
                    problems++;
                    addMessage(results, "error", "CPU and motherboard sockets do not match.");
                }
            }

            if (board && ram) {
                checks++;
                if (board.memory === ram.memory) {
                    addMessage(results, "success", "RAM generation matches the motherboard: " + ram.memory + ".");
                } else {
                    problems++;
                    addMessage(results, "error", "RAM generation does not match the motherboard.");
                }
            }

            if (cpu && gpu && gpu.id === "none") {
                checks++;
                if (cpu.integrated) {
                    addMessage(results, "success", "This CPU has integrated graphics, so a dedicated graphics card is not selected.");
                } else {
                    problems++;
                    addMessage(results, "error", "This CPU model does not have integrated graphics. A dedicated GPU is needed for display output.");
                }
            }

            if (cpu && gpu && psu) {
                checks++;
                const recommended = getRecommendedPSU();
                if (psu.watts >= recommended) {
                    addMessage(results, "success", "PSU capacity is at or above the estimated recommendation (" + recommended + "W).");
                } else {
                    problems++;
                    addMessage(results, "warning", "The selected PSU is below the estimated recommendation of " + recommended + "W. Consider a higher-capacity unit.");
                }
            }

            if (board && pcCase) {
                checks++;
                const fits = pcCase.form === "FULL" || pcCase.form === "ATX" ||
                    (pcCase.form === "mATX" && board.form === "mATX");

                if (fits) {
                    addMessage(results, "success", "The selected case supports the motherboard's listed form factor.");
                } else {
                    problems++;
                    addMessage(results, "error", "The selected motherboard may be too large for this case.");
                }
            }

            if (checks > 0 && problems === 0) {
                addMessage(results, "success", "No problems found in the checks currently available.");
            }

            if (checks > 0 && problems > 0) {
                addMessage(results, "warning", problems + " potential compatibility issue(s) found.");
            }

            addMessage(results, "neutral", "These are simplified checks. They do not verify BIOS support, exact GPU clearance, cooler clearance, connectors, or every manufacturer's specification.");
        }

        // -------------------------------------
        // BUILD SUMMARY
        // -------------------------------------

        function updateSummary() {
            let total = 0;
            let count = 0;

            categories.forEach(category => {
                const part = getPart(category);
                if (part) {
                    total += part.price;
                    count++;
                }
            });

            document.getElementById("buildTotal").textContent = money(total);
            document.getElementById("componentCount").textContent = count + " / 7";

            const recommended = getRecommendedPSU();
            document.getElementById("recommendedPsu").textContent = recommended ? recommended + "W+" : "--";
            checkCompatibility();
        }

        // -------------------------------------
        // SAVE BUILD
        // -------------------------------------

        function getBuildData() {
            const build = {};
            categories.forEach(category => {
                build[category] = selects[category].value;
            });
            return build;
        }

        function saveBuild() {
            try {
                localStorage.setItem("virtualbyte_saved_build", JSON.stringify(getBuildData()));
                alert("Your PC build has been saved!");
            } catch (error) {
                alert("Could not save your build in this browser.");
            }
        }

        // -------------------------------------
        // LOAD BUILD
        // -------------------------------------

        function loadBuild() {
            try {
                const saved = localStorage.getItem("virtualbyte_saved_build");
                if (!saved) {
                    alert("You haven't saved a build yet.");
                    return;
                }

                const build = JSON.parse(saved);
                if (!build || typeof build !== "object") throw new Error("Invalid saved build");

                if (build.cpu && parts.cpu.some(p => p.id === build.cpu)) {
                    selects.cpu.value = build.cpu;
                }

                updateMotherboards();

                if (build.motherboard && Array.from(selects.motherboard.options).some(option => option.value === build.motherboard)) {
                    selects.motherboard.value = build.motherboard;
                }

                updateRAM();

                categories.forEach(category => {
                    if (category === "cpu" || category === "motherboard" || category === "ram") return;
                    const exists = parts[category].some(part => part.id === build[category]);
                    if (exists) selects[category].value = build[category];
                });

                if (build.ram && parts.ram.some(p => p.id === build.ram)) {
                    const ramExists = Array.from(selects.ram.options).some(option => option.value === build.ram);
                    if (ramExists) selects.ram.value = build.ram;
                }

                updateSummary();
                alert("Your saved build has been loaded!");
            } catch (error) {
                alert("Could not load the saved build.");
            }
        }

        // -------------------------------------
        // CLEAR BUILD
        // -------------------------------------

        function clearBuild() {
            categories.forEach(category => {
                selects[category].value = "";
            });
            updateMotherboards();
            updateRAM();
            updateSummary();
        }

        // -------------------------------------
        // RESET BUILD TO DEFAULTS
        // -------------------------------------

        function resetBuild() {
            selects.cpu.value = "r5600";
            updateMotherboards();
            selects.motherboard.value = "b550";
            updateRAM();
            selects.ram.value = "d432";
            selects.gpu.value = "rtx4060";
            selects.storage.value = "nvme1";
            selects.psu.value = "p650";
            selects.case.value = "mcase";
            updateSummary();
        }

        // -------------------------------------
        // COPY BUILD SUMMARY
        // -------------------------------------

        async function copyBuild() {
            const lines = ["VIRTUALBYTE PC BUILD", "--------------------"];
            let total = 0;

            categories.forEach(category => {
                const part = getPart(category);
                if (part) {
                    lines.push(category.toUpperCase() + ": " + part.name + " (" + money(part.price) + ")");
                    total += part.price;
                } else {
                    lines.push(category.toUpperCase() + ": Not selected");
                }
            });

            lines.push("--------------------");
            lines.push("TOTAL: " + money(total));
            lines.push("Prices are illustrative estimates.");
            const summaryText = lines.join("\n");

            try {
                await navigator.clipboard.writeText(summaryText);
                alert("Build summary copied!");
            } catch (error) {
                alert("Clipboard access was unavailable. Try using the website over HTTPS.");
            }
        }

        // -------------------------------------
        // EVENT LISTENERS
        // -------------------------------------

        selects.cpu.addEventListener("change", () => {
            updateMotherboards();
            updateSummary();
        });

        selects.motherboard.addEventListener("change", () => {
            updateRAM();
            updateSummary();
        });

        categories.forEach(category => {
            if (category === "cpu" || category === "motherboard") return;
            selects[category].addEventListener("change", updateSummary);
        });

        document.getElementById("saveBuild").addEventListener("click", saveBuild);
        document.getElementById("loadBuild").addEventListener("click", loadBuild);
        document.getElementById("clearBuild").addEventListener("click", clearBuild);
        document.getElementById("resetBuild").addEventListener("click", resetBuild);
        document.getElementById("copyBuild").addEventListener("click", copyBuild);

        // -------------------------------------
        // INITIAL BUILD
        // -------------------------------------

        categories.forEach(category => {
            fillSelect(category, parts[category]);
        });

        // Start with every component unselected. The Reset button still loads defaults.
        updateSummary();
    }

    // -------------------------------------
    // BENCHMARK SIMULATOR
    // -------------------------------------

    const benchmarkButton = document.getElementById("benchmarkButton");

    if (benchmarkButton) {
        benchmarkButton.addEventListener("click", () => {
            const scoreElement = document.getElementById("benchmarkScore");
            const progress = document.getElementById("benchmarkProgress");
            const label = document.getElementById("benchmarkLabel");

            benchmarkButton.disabled = true;
            benchmarkButton.textContent = "Testing...";
            scoreElement.textContent = "...";
            label.textContent = "Running simulation";
            progress.style.width = "0%";

            setTimeout(() => {
                const score = Math.floor(Math.random() * 7000) + 3000;
                scoreElement.textContent = score.toLocaleString("en-US");
                progress.style.width = Math.min(score / 100, 100) + "%";
                label.textContent = "Simulation complete";
                benchmarkButton.disabled = false;
                benchmarkButton.textContent = "Run Again →";
            }, 1200);
        });
    }

});