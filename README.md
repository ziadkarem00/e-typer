<p align="center">
  <img src="assets/banner.jpg" alt="E-Typer — Privacy-First Instant Email Expander" width="100%" />
</p>

<h1 align="center">⚡ E-Typer</h1>

<p align="center">
  <strong>Type <code>z@</code>. Get your full email. Everywhere on the web.</strong>
</p>

<p align="center">
  <a href="https://github.com/ziadkarem00/e-typer/releases">
    <img src="https://img.shields.io/badge/Download-E--Typer%20v1.0.0%20ZIP-10b981?style=for-the-badge&logo=github" alt="Download E-Typer v1.0.0" />
  </a>
  <img src="https://img.shields.io/badge/Manifest-V3-6366f1?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/Privacy-100%25%20Local-a855f7?style=for-the-badge" alt="100% Local & Private" />
  <a href="https://github.com/ziadkarem00/e-typer/blob/main/LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-ec4899?style=for-the-badge" alt="MIT License" />
  </a>
</p>

<p align="center">
  An open-source, privacy-first Chromium extension that expands custom keyboard shortcuts into your email address in milliseconds — with zero tracking, zero servers, and universal framework support.
</p>

---

## ✨ How It Works

<p align="center">
  <img src="assets/how-it-works.jpg" alt="How E-Typer Works" width="90%" />
</p>

1. **Type your shortcut** (like `z@` or `o@`) in any login form, signup field, or rich-text editor.
2. **Instant local expansion** detects the trigger before your cursor and swaps it out locally in milliseconds.
3. **Works everywhere** — dispatches native `input` and `change` events so React, Vue, Angular, and Svelte forms recognize it immediately.

---

## 🎨 Popup & Live Settings

<p align="center">
  <img src="assets/popup-preview.jpg" alt="E-Typer Dark-Mode Popup UI" width="85%" />
</p>

Configure everything directly from your browser toolbar without reloading open tabs:

- **One-Click Toggle:** Enable or pause auto-expansion anytime.
- **Custom Trigger & Email:** Pick any short trigger (e.g., `z@`, `o@`, `work@`) and pair it with your email address.
- **Built-In Test Box:** Try out your shortcut right inside the popup before using it on the web.
- **Live Sync:** Changes saved via `chrome.storage.sync` apply instantly across all open tabs.

---

## 🚀 Key Features

| Feature | Details |
| :--- | :--- |
| ⚡ **Instant Expansion** | Replaces your custom trigger the moment you finish typing it, keeping the cursor positioned right after your email. |
| 🔒 **Privacy-First** | Requests only the `storage` permission. No analytics, no background network requests, and no external servers. |
| 🌐 **Framework-Ready** | Uses `setRangeText` and synthetic `input`/`change` events for seamless compatibility with **React, Vue, Angular, Svelte**, native `<input>`/`<textarea>`, and `contentEditable` fields. |
| 🛡️ **Smart Exclusions** | Automatically ignores sensitive or non-text inputs (`password`, `file`, `checkbox`, `radio`, `submit`, `color`, etc.). |
| 🪶 **Lightweight MV3** | Built on Chrome Manifest V3 with minimal overhead and zero third-party dependencies. |

---

## 📥 Installation (Free & Unpacked)

1. Head to the [E-Typer Releases Page](https://github.com/ziadkarem00/e-typer/releases) and download **`e-typer.zip`**.
2. Extract the `.zip` archive to a permanent folder on your computer.
3. Open your Chromium browser's extensions page:
   - **Brave:** `brave://extensions`
   - **Chrome:** `chrome://extensions`
   - **Edge:** `edge://extensions`
4. Enable **Developer mode** (toggle in the top-right corner).
5. Click **Load unpacked** (top-left) and select the extracted `e-typer` folder.
6. Pin **E-Typer** to your toolbar, click the icon, and set your trigger & email address.

---

## 🗂️ Project Structure

```text
e-typer/
├── assets/
│   ├── banner.jpg           # README hero banner
│   ├── how-it-works.jpg     # 3-step expansion flow graphic
│   └── popup-preview.jpg    # Extension popup UI showcase
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── popup/
│   ├── popup.html           # Settings & test-box UI
│   ├── popup.css            # Dark-mode glassmorphic styling
│   └── popup.js             # Validation & chrome.storage.sync logic
├── content.js               # Input listener & universal text expander
├── manifest.json            # Manifest V3 configuration
└── README.md
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open an issue or pull request on the [issues page](https://github.com/ziadkarem00/e-typer/issues).

---

## 📄 License

Distributed under the **MIT License**. Made by [@ziadkarem00](https://github.com/ziadkarem00).
