# E-Typer

**An email shortcut expander for Chromium browsers.** Type a short trigger such as `z@` and replace it with your configured email address while filling supported webpage text fields.

<p align="center"><img src="docs/preview.jpg" alt="Actual E-Typer settings popup with fictional example email" width="360"></p>

*Actual local popup preview with simulated extension-storage settings and a fictional email address. The project license applies to first-party source code; see Licensing below.*

## How it works

1. Set a distinctive trigger and your own email address in the toolbar popup.
2. Try the trigger in the popup's interactive test field.
3. Save settings, then type the trigger in a supported webpage text field.

The content script replaces text immediately before the cursor and emits input/change events to help frameworks recognize the update. The popup provides a live enable/pause switch and updates open tabs when preferences change.

- Native text inputs and textareas; selected content-editable elements.
- Password and several non-text inputs are explicitly excluded.
- Manifest V3; no build step or third-party runtime dependencies.
- No extension-owned backend, analytics code or network request was found in the reviewed scripts.

## Installation

```bash
git clone https://github.com/ziadkarem00/e-typer.git
```

Alternatively download the repository ZIP from **Code → Download ZIP**, then extract it.

1. Open `chrome://extensions`, `brave://extensions`, or `edge://extensions`.
2. Enable Developer mode and select **Load unpacked**.
3. Choose the folder containing `manifest.json`.
4. Open E-Typer from the browser toolbar, **replace the current default address with your own**, choose a trigger, and save.
5. Test on a regular webpage. Browser-protected pages, some input types, iframes or complex rich-text editors may not support expansion.

## Privacy and permissions

The extension requests `storage` and injects its content script on eligible pages matching `<all_urls>` so it can detect the trigger while typing. This is broad webpage access; only install an extension whose source you trust. The email, trigger and toggle are stored in **chrome.storage.sync**, which can sync with your browser account instead of remaining solely on one machine. The extension is intended for ordinary email entry, not storing passwords or secrets.

## Structure

```
manifest.json       Extension metadata and content script registration
content.js          Trigger detection, cursor handling and replacement
popup/              Settings form, live test and sync-storage persistence
icons/              Extension icon sizes
assets/             Existing promotional illustrations
docs/preview.jpg    Verified local popup screenshot (sample address)
```

## Verification and limitations

JavaScript syntax checked. The popup expanded a fictional trigger to the sample email in a local browser test with simulated Chrome storage. The content script was separately exercised against native text inputs and textareas, with password input unchanged. A regression check in Chromium with simulated storage reproduced repeated expansion when the replacement itself ends with the trigger (`.com` → `user@example.com`). The current source guards its own synchronous input/change events and does not expand unfinished IME composing input. Text inputs, textareas, content-editable text, password exclusion, and the next non-composing input passed the regression check. The published v1.0.0 ZIP predates this fix; use the current source checkout for the correction. Full behavior across every browser/editor combination and end-to-end extension installation were not tested.

## Licensing

Built by [Ziad Karem](https://github.com/ziadkarem00). First-party extension source code is available under the [MIT License](LICENSE). Third-party components, fonts, icons, promotional images, screenshots, branding and other visual assets are not relicensed; their applicable rights and notices remain unchanged.
