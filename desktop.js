
:root {
    --accent: #7562ed;
    --text: #202335;
    --muted: #81869a;
    --window: #ffffff;
    --surface: #f3f4f9;
    --border: #e4e6ef;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
}

body {
    font-family: "Segoe UI", Arial, sans-serif;
    overflow: hidden;
}

button, input, select, textarea {
    font: inherit;
}

button {
    cursor: pointer;
}

#desktop {
    height: 100vh;
    width: 100vw;
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #102d65, #416fd0 55%, #8d68d8);
    background-size: cover;
    color: var(--text);
}

#desktop.wallpaper-blue {
    background: linear-gradient(135deg, #102d65, #416fd0 55%, #8d68d8);
}

#desktop.wallpaper-purple {
    background: linear-gradient(135deg, #32145f, #7548c8 55%, #d17ac6);
}

#desktop.wallpaper-sunset {
    background: linear-gradient(135deg, #32134f, #c44e70 55%, #f5a45e);
}

#desktop.wallpaper-dark {
    background: radial-gradient(ellipse at 30% 20%, #293b67, #111321 65%, #070911);
}

#desktop.wallpaper-green {
    background: linear-gradient(135deg, #064e47, #168d80 55%, #8acb87);
}

/* DESKTOP ICONS */

.desktop-icons {
    position: absolute;
    top: 16px;
    left: 14px;
    display: flex;
    flex-direction: column;
    gap: 9px;
}

.desktop-icon {
    width: 82px;
    min-height: 78px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border: 1px solid transparent;
    border-radius: 7px;
    background: transparent;
    color: white;
    text-shadow: 0 1px 4px #0008;
}

.desktop-icon:hover,
.desktop-icon:focus {
    background: #ffffff25;
    border-color: #ffffff55;
    outline: none;
}

.desktop-icon span {
    font-size: 32px;
}

.desktop-icon small {
    font-size: 11px;
    text-align: center;
}

/* WINDOWS */

.window {
    display: none;
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    width: min(620px, calc(100vw - 30px));
    height: min(460px, calc(100vh - 100px));
    background: var(--window);
    border: 1px solid #ffffff80;
    border-radius: 11px;
    box-shadow: 0 18px 60px #0005;
    overflow: hidden;
    z-index: 10;
}

.window.active {
    display: flex;
    flex-direction: column;
}

.window.maximized {
    top: 8px;
    left: 8px;
    width: calc(100vw - 16px);
    height: calc(100vh - 56px);
    transform: none;
}

.window-titlebar {
    height: 43px;
    flex-shrink: 0;
    padding-left: 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #f7f7fb;
    border-bottom: 1px solid var(--border);
    font-size: 12px;
    font-weight: 600;
    user-select: none;
    cursor: grab;
}

.window-titlebar:active {
    cursor: grabbing;
}

.window-controls {
    display: flex;
    height: 100%;
}

.window-controls button {
    width: 43px;
    border: none;
    background: transparent;
    font-size: 17px;
    color: #333;
}

.window-controls button:hover {
    background: #e6e7ed;
}

.window-controls button:last-child:hover {
    background: #e54d58;
    color: white;
}

.window-content {
    padding: 23px;
    overflow: auto;
    flex: 1;
    background: var(--window);
}

.window-content h2 {
    font-size: 22px;
    margin-bottom: 9px;
}

.muted {
    color: var(--muted);
    font-size: 12px;
}

/* COMPUTER */

.drive-card {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px;
    margin-top: 13px;
    border: 1px solid var(--border);
    border-radius: 9px;
    background: var(--surface);
}

.drive-card > span {
    font-size: 28px;
}

.drive-card div {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.drive-card strong {
    font-size: 12px;
}

.drive-card small {
    color: var(--muted);
    font-size: 10px;
}

.system-info {
    margin-top: 25px;
    padding: 17px;
    border-radius: 9px;
    background: var(--surface);
}

.system-info h3 {
    margin-bottom: 12px;
    font-size: 14px;
}

.system-info p {
    margin-top: 8px;
    color: var(--muted);
    font-size: 11px;
}

/* NOTEPAD */

.notepad-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
}

.notepad-menu {
    height: 38px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 4px 10px;
    border-bottom: 1px solid var(--border);
}

.notepad-menu button {
    padding: 5px 12px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 5px;
    font-size: 10px;
}

.notepad-menu button:hover {
    background: #e8e5ff;
}

#notepadStatus {
    margin-left: auto;
    color: var(--muted);
    font-size: 10px;
}

#notepadText {
    flex: 1;
    width: 100%;
    padding: 17px;
    resize: none;
    outline: none;
    border: none;
    font-family: Consolas, monospace;
    font-size: 13px;
    line-height: 1.6;
    color: var(--text);
    background: var(--window);
}

/* CALCULATOR */

.calculator-content {
    width: min(100%, 340px);
    margin: auto;
    padding: 18px;
}

#calculatorDisplay {
    width: 100%;
    height: 66px;
    padding: 12px;
    margin-bottom: 13px;
    text-align: right;
    font-size: 27px;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface);
    color: var(--text);
}

.calculator-buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 7px;
}

.calculator-buttons button {
    min-height: 48px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: var(--surface);
    color: var(--text);
    font-size: 15px;
}

.calculator-buttons button:hover {
    background: #e4e0ff;
}

.calculator-buttons .equals {
    grid-row: span 2;
    background: var(--accent);
    color: white;
}

.calculator-buttons .zero {
    grid-column: span 2;
}

/* SETTINGS */

.settings-content {
    background: var(--window);
}

.settings-section {
    margin-top: 20px;
    padding: 17px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
}

.settings-section h3 {
    margin-bottom: 10px;
    font-size: 14px;
}

.settings-section label:not(.setting-toggle) {
    display: block;
    margin-top: 15px;
    margin-bottom: 7px;
    font-size: 11px;
    font-weight: 600;
}

.settings-section select {
    width: 100%;
    padding: 11px;
    border: 1px solid var(--border);
    border-radius: 7px;
    background: white;
    color: #222;
    font-size: 11px;
}

.time-preview {
    display: flex;
    flex-direction: column;
    gap: 5px;
    margin-top: 17px;
    padding: 15px;
    border-radius: 9px;
    background: #20243a;
    color: white;
}

.time-preview span {
    color: #c5c6d6;
    font-size: 10px;
}

.time-preview strong {
    color: #b7aaff;
    font-size: 28px;
    font-variant-numeric: tabular-nums;
}

.time-preview small {
    color: #c5c6d6;
    font-size: 10px;
}

.setting-toggle {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-top: 17px;
    font-size: 11px;
}

/* CALENDAR */

.calendar-content {
    text-align: center;
}

.calendar-content h2 {
    margin-bottom: 20px;
}

.calendar-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
}

.calendar-grid > div {
    min-height: 38px;
    display: grid;
    place-items: center;
    border-radius: 6px;
    font-size: 11px;
}

.calendar-grid .day-name {
    color: var(--muted);
    font-weight: 700;
}

.calendar-grid .today {
    background: var(--accent);
    color: white;
    font-weight: 700;
}

/* START MENU */

#startMenu {
    display: none;
    position: absolute;
    z-index: 1000;
    left: 10px;
    bottom: 62px;
    width: min(340px, calc(100vw - 20px));
    padding: 18px;
    border: 1px solid #ffffff70;
    border-radius: 13px;
    background: #f7f7fc;
    box-shadow: 0 12px 40px #0005;
}

#startMenu.open {
    display: block;
}

.start-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding-bottom: 15px;
    border-bottom: 1px solid var(--border);
}

.user-avatar {
    width: 39px;
    height: 39px;
    display: grid;
    place-items: center;
    background: var(--accent);
    color: white;
    border-radius: 50%;
    font-size: 19px;
    font-weight: 800;
}

.start-header div:last-child {
    display: flex;
    flex-direction: column;
    gap: 3px;
}

.start-header strong {
    font-size: 12px;
}

.start-header small {
    color: var(--muted);
    font-size: 10px;
}

#startSearch {
    width: 100%;
    padding: 11px;
    margin: 15px 0;
    border: 1px solid var(--border);
    border-radius: 7px;
    outline-color: var(--accent);
}

#startMenu h4 {
    margin: 5px 0 10px;
    font-size: 11px;
}

.start-apps {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
}

.start-apps button {
    padding: 12px 7px;
    text-align: left;
    background: transparent;
    border: none;
    border-radius: 6px;
    font-size: 11px;
}

.start-apps button:hover {
    background: #e9e7f7;
}

.start-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 15px;
    padding-top: 12px;
    border-top: 1px solid var(--border);
    font-size: 10px;
    color: var(--muted);
}

#startPower {
    width: 35px;
    height: 35px;
    border: none;
    border-radius: 7px;
    background: transparent;
    font-size: 17px;
}

#startPower:hover {
    background: #e9e7f7;
}

/* TASKBAR */

#taskbar {
    position: absolute;
    z-index: 900;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 48px;
    display: flex;
    align-items: center;
    gap: 7px;
    padding: 0 9px;
    background: #101523eF;
    border-top: 1px solid #ffffff22;
    color: white;
    backdrop-filter: blur(18px);
}

#startButton {
    width: 39px;
    height: 38px;
    border: none;
    border-radius: 7px;
    background: transparent;
    color: #a99cff;
    font-size: 27px;
}

#startButton:hover {
    background: #ffffff20;
}

#taskbarApps {
    display: flex;
    gap: 5px;
    flex: 1;
    overflow: auto;
}

.taskbar-app {
    min-width: 40px;
    max-width: 150px;
    height: 35px;
    padding: 0 11px;
    border: none;
    border-bottom: 2px solid transparent;
    border-radius: 5px;
    background: #ffffff12;
    color: white;
    font-size: 11px;
}

.taskbar-app:hover,
.taskbar-app.selected {
    background: #ffffff25;
    border-bottom-color: #a99cff;
}

.taskbar-right {
    display: flex;
    align-items: center;
    gap: 8px;
}

.taskbar-region {
    color: #c5c6d6;
    font-size: 10px;
}

#taskbarClock {
    min-width: 73px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 4px 7px;
    background: transparent;
    color: white;
    border: none;
    border-radius: 5px;
}

#taskbarClock:hover {
    background: #ffffff20;
}

#taskbarTime {
    font-size: 11px;
    font-variant-numeric: tabular-nums;
}

#taskbarDate {
    font-size: 9px;
    color: #c5c6d6;
}

/* POWER SCREEN */

#powerScreen {
    display: none;
    position: absolute;
    z-index: 2000;
    inset: 0;
    background: #101523;
    color: white;
    align-items: center;
    justify-content: center;
    text-align: center;
}

#powerScreen.visible {
    display: flex;
}

.power-logo {
    width: 70px;
    height: 70px;
    display: grid;
    place-items: center;
    margin: 0 auto 20px;
    background: var(--accent);
    border-radius: 18px;
    font-size: 35px;
    font-weight: 900;
}

.power-content h1 {
    font-size: 27px;
}

.power-content p {
    margin-top: 9px;
    color: #aeb3c5;
    font-size: 12px;
}

#powerOnButton {
    margin-top: 25px;
    padding: 13px 22px;
    border: none;
    border-radius: 8px;
    background: var(--accent);
    color: white;
    font-weight: 700;
}

/* DARK WINDOW THEME */

#desktop.dark-windows {
    --window: #202437;
    --surface: #292e43;
    --text: #f1f2fa;
    --muted: #a9aec2;
    --border: #3a4059;
}

#desktop.dark-windows .window-titlebar {
    background: #292e43;
    color: white;
}

#desktop.dark-windows .window-controls button {
    color: white;
}

#desktop.dark-windows .window-controls button:hover {
    background: #414760;
}

#desktop.dark-windows .window-controls button:last-child:hover {
    background: #e54d58;
}

#desktop.dark-windows .settings-section,
#desktop.dark-windows .drive-card,
#desktop.dark-windows .system-info {
    background: var(--surface);
}

#desktop.dark-windows .settings-section select {
    background: #292e43;
    color: white;
}

#desktop.dark-windows #notepadText {
    color: white;
}

/* =========================================
   VIRTUALBYTE BROWSER 1.1
========================================= */

.browser-window {
    width: min(1050px, calc(100vw - 30px));
    height: min(700px, calc(100vh - 85px));
}

.browser-content {
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    background: var(--window);
}

.browser-tabs {
    display: flex;
    align-items: center;
    gap: 5px;
    min-height: 39px;
    padding: 5px 8px 0;
    background: var(--surface);
    border-bottom: 1px solid var(--border);
}

.browser-tabs-list {
    display: flex;
    align-items: center;
    gap: 5px;
    flex: 1;
    min-width: 0;
    overflow-x: auto;
}

.browser-tab {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 100px;
    max-width: 190px;
    height: 32px;
    padding: 0 9px;
    border: 1px solid transparent;
    border-radius: 7px 7px 0 0;
    background: transparent;
    color: var(--text);
    font-size: 11px;
}

.browser-tab.active {
    background: var(--window);
    border-color: var(--border);
    border-bottom-color: var(--window);
}

.browser-tab-title {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: left;
}

.browser-tab-close {
    width: 19px;
    height: 19px;
    border: none;
    border-radius: 4px;
    background: transparent;
    color: var(--muted);
}

.browser-tab-close:hover {
    background: #e54d58;
    color: white;
}

#browserNewTab {
    width: 29px;
    height: 29px;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: var(--text);
    font-size: 20px;
}

#browserNewTab:hover {
    background: #ffffff80;
}

.browser-toolbar {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 9px;
    border-bottom: 1px solid var(--border);
    background: var(--window);
}

.browser-toolbar > button {
    width: 33px;
    height: 33px;
    flex-shrink: 0;
    border: none;
    border-radius: 7px;
    background: var(--surface);
    color: var(--text);
    font-size: 17px;
}

.browser-toolbar > button:hover {
    background: #e4e0ff;
}

#browserAddressForm {
    display: flex;
    align-items: center;
    gap: 7px;
    flex: 1;
    min-width: 0;
    height: 35px;
    padding: 0 9px;
    border: 1px solid var(--border);
    border-radius: 20px;
    background: var(--surface);
}

.browser-security {
    font-size: 11px;
    flex-shrink: 0;
}

#browserAddress {
    flex: 1;
    min-width: 0;
    height: 100%;
    border: none;
    outline: none;
    background: transparent;
    color: var(--text);
    font-size: 12px;
}

#browserAddressForm button {
    border: none;
    background: transparent;
    color: var(--accent);
    font-size: 17px;
}

.browser-page-container {
    position: relative;
    display: flex;
    flex: 1;
    min-height: 0;
    background: #fff;
}

.browser-pages {
    position: relative;
    flex: 1;
    min-width: 0;
    min-height: 0;
}

.browser-frame {
    display: none;
    width: 100%;
    height: 100%;
    border: none;
    background: white;
}

.browser-frame.active {
    display: block;
}

.browser-info {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 2;
    padding: 7px 12px;
    background: #f5f5f7ee;
    border-top: 1px solid #ddd;
    color: #555;
    font-size: 10px;
    text-align: center;
    pointer-events: none;
}

#desktop.dark-windows .browser-tabs,
#desktop.dark-windows .browser-toolbar {
    background: var(--surface);
}

#desktop.dark-windows .browser-tab {
    color: var(--text);
}

#desktop.dark-windows .browser-tab.active {
    background: var(--window);
    border-color: var(--border);
}

#desktop.dark-windows .browser-toolbar > button {
    background: #343a52;
    color: white;
}

#desktop.dark-windows #browserAddressForm {
    background: #343a52;
    border-color: var(--border);
}

#desktop.dark-windows #browserAddress {
    color: white;
}

#desktop.dark-windows .browser-info {
    background: #202437ed;
    border-color: #3a4059;
    color: #c5c6d6;
}

/* MOBILE */

@media (max-width: 600px) {
    .window {
        width: calc(100vw - 16px);
        height: calc(100vh - 85px);
    }

    .desktop-icons {
        gap: 4px;
    }

    .desktop-icon {
        min-height: 67px;
        width: 70px;
    }

    .desktop-icon span {
        font-size: 27px;
    }

    .desktop-icon small {
        font-size: 9px;
    }

    .window-content {
        padding: 16px;
    }

    #taskbar {
        padding: 0 5px;
        gap: 3px;
    }

    .taskbar-region {
        display: none;
    }

    .browser-window {
        width: calc(100vw - 16px);
        height: calc(100vh - 85px);
    }

    .browser-toolbar {
        gap: 3px;
        padding: 6px;
    }

    .browser-toolbar > button {
        width: 29px;
        height: 31px;
        font-size: 15px;
    }

    #browserAddressForm {
        gap: 4px;
        padding: 0 6px;
    }

    #browserAddress {
        font-size: 10px;
    }

    .browser-tab {
        min-width: 80px;
        max-width: 130px;
    }

    .browser-info {
        font-size: 9px;
    }
}
