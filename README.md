# YouTube Modelization Redux

A visual-only Chromium MV3 extension for applying a personal theme to YouTube pages. It is not affiliated with YouTube or Google and does not alter YouTube functionality.

## Files

- `manifest.json` — MV3 configuration and YouTube host match patterns
- `content.js` — loads local settings and applies page attributes/variables
- `styles.css` — YouTube visual styling
- `settings.html` / `settings.css` / `settings.js` — local settings page
- `assets/smg4-logo.svg` — bundled local preset logo; no external assets are loaded

## Features

- Dark, light, and custom themes
- Solid color or locally selected background image
- Accent color and interface contrast
- Optional local custom logo or the bundled **SMG4 Logo** visual preset
- Optional subtle loading pulse or progress mark
- One-click **Reset to YouTube defaults** control
- Settings and selected image data stay in local extension storage

## Install locally

1. Open `chrome://extensions` in a Chromium browser.
2. Enable **Developer mode**.
3. Select **Load unpacked** and choose this repository folder.
4. Open the extension's **Options** page. If you have just updated an unpacked extension, reload it from the extensions page first.

## Change the theme and logo

- Choose dark, light, or custom theme, then set the background, accent, and contrast options as desired.
- To use a background image, choose **Local image** and select a PNG, JPEG, WebP, or GIF from your device. Images are limited to 5 MB.
- Check **SMG4 Logo** to apply the included local blue-and-white logo to the visible masthead logo on YouTube. The switch saves immediately and existing YouTube tabs update automatically; if the visible logo does not refresh, reload that YouTube page.
- The SMG4 preset is a personal visual customization only. It does not modify YouTube's name in tabs, URLs, page metadata, account controls, or browser security UI.
- To use a different local logo instead, leave **SMG4 Logo** unchecked and choose an image under “Or choose your own local logo image.”
- Set Loading appearance to **YouTube original appearance** to disable optional loading styling.
- Select **Reset to YouTube defaults** to disable the preset, clear stored custom images, and restore the original visible logo and default theme settings.

## Privacy and scope

The extension uses `chrome.storage.local` and has no remote scripts, analytics, tracking, or network-request code. It only operates on YouTube pages. It does not access credentials, cookies, tokens, messages, or account details.

## Accessibility and maintenance

The settings use labeled semantic controls, keyboard navigation, and visible focus outlines. The optional animation respects `prefers-reduced-motion`. Logo replacement is limited to the visible masthead logo element and page styling is designed to degrade gracefully if YouTube changes its layout.
