# YouTube Modelization Redux

A visual-only Chromium MV3 extension for applying a personal theme to YouTube pages. It is not affiliated with YouTube or Google and does not alter YouTube functionality.

## Files

- `manifest.json` — MV3 configuration and host match patterns
- `content.js` — loads local settings and applies page attributes/variables
- `styles.css` — maintainable YouTube visual styling
- `settings.html` / `settings.css` / `settings.js` — local settings page

## Features

- Dark, light, and custom themes
- Solid or locally selected background image
- Accent color and interface contrast
- Optional locally selected visible logo replacement
- Optional subtle loading pulse or progress mark
- Reset-to-default action
- Local storage only, without network requests or analytics

## Install locally

1. Open `chrome://extensions` in a Chromium browser.
2. Enable **Developer mode**.
3. Select **Load unpacked**.
4. Choose this repository folder.
5. Open YouTube and select the extension’s **Options** or open `chrome-extension://<extension-id>/settings.html`.

## Use

- Open the extension settings and choose dark, light, or custom colors.
- Choose a solid background or select a PNG, JPEG, WebP, or GIF from your device. Local images are limited to 5 MB.
- Choose an accent color and normal or high interface contrast.
- To replace the masthead logo, select a local image under **Visible logo**. This only changes the visible logo element in YouTube’s page UI; it does not change the browser tab title, address bar, URL, page metadata, or security indicators.
- The loading options let you keep YouTube’s original appearance or apply a small optional visual mark.
- Use **Reset to YouTube defaults** to remove stored customization.

## Privacy and scope

All values and selected images are stored with `chrome.storage.local`. The extension has no remote scripts, external assets, analytics, tracking, or network request code. It only declares YouTube host access and local storage permission. It does not read credentials, cookies, tokens, messages, or account details.

## Maintenance

The styles use stable YouTube element names and broad, semantic containers where possible. They are intended to degrade gracefully if YouTube changes. The extension never removes navigation, account controls, consent flows, playback controls, or address/browser security UI.

## Accessibility

The settings use semantic labels and fieldsets, support keyboard focus, and provide visible focus outlines. Loading effects honor `prefers-reduced-motion` and remain optional.
