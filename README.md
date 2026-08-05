# 📧 E-Typer: Instant Email Text Expander Extension

> **Open-Source, Privacy-First Chrome & Edge Extension (Manifest V3)**  
> Automatically replace custom trigger words (e.g., `o@`, `z@`, `mymail`) with your preferred email address in any text field across the web.

---

## ✨ Key Features

- ⚡ **Instant Text Expansion**: Expands your shortcut trigger into your email address as soon as you finish typing it.
- 🎯 **Universal Compatibility**: Works seamlessly across standard `<input>`, `<textarea>`, and rich text `contentEditable` fields.
- ⚛️ **Modern Web Framework Ready**: Dispatches synthetic `input` and `change` events (`Event('input', { bubbles: true })`) so React, Angular, Vue, and Svelte forms detect changes correctly.
- 🔄 **Live Sync**: Settings sync dynamically across open tabs using `chrome.storage.onChanged` without requiring page reloads.
- 🔒 **100% Privacy & Offline Execution**: Zero external server calls, zero tracking, zero analytics. Everything is stored locally via `chrome.storage.sync`.
- 🎨 **Sleek Interface**: Modern dark/light adaptive UI featuring a live interactive playground to test shortcuts right inside the popup.

---

## 📁 File Architecture

```text
E-typer/
├── manifest.json         # Manifest V3 extension configuration
├── content.js            # Content script for keystroke detection & expansion
├── popup/
│   ├── popup.html        # Modern extension popup interface
│   ├── popup.css         # Responsive glassmorphic design system
│   └── popup.js          # Popup logic, validation & storage management
└── icons/
    ├── icon16.png        # Toolbar icon (16x16)
    ├── icon48.png        # Extension manager icon (48x48)
    └── icon128.png       # Webstore & installation icon (128x128)
```

---

## 🚀 Installation Guide

### Chrome / Edge / Brave / Opera

1. Download or clone this repository to your local computer.
2. Open your browser and navigate to `chrome://extensions` (or `edge://extensions`).
3. Enable **Developer Mode** in the top right corner.
4. Click **Load unpacked**.
5. Select the project folder (`E typer`).
6. Click the **E-Typer** icon in your browser extension toolbar to set your custom email and trigger word!

---

## 🛠️ Usage

1. Open the **E-Typer** popup by clicking its icon.
2. Enter your **Email Address** (e.g. `omar2343@gmail.com`).
3. Enter your **Custom Trigger** word (e.g. `o@` or `z@`).
4. Click **Save Settings**.
5. Go to any website (e.g., Gmail, GitHub, Notion, X/Twitter, or your own local app) and type your trigger word in any input box. It will instantly expand to your email address!

---

## 🔒 Privacy Statement

E-Typer is designed with absolute privacy in mind:
- **No Remote Servers**: Zero external requests or network connections are made.
- **Local Storage Only**: Your settings are saved securely using Chrome's built-in `chrome.storage.sync` API.
- **Open Source**: All code is readable, self-contained, and open-source.

---

## 📄 License

MIT License. Free to use, modify, and distribute.
