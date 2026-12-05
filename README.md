# YouTube Modelization Redux

**Personal, visual-only YouTube styling for Chromium browsers.** Customize the visible YouTube page with local themes, backgrounds, and logos. It does not change YouTube accounts, navigation, playback, recommendations, or functionality and is not an official YouTube product.

> **Channel:** [SMG4 on YouTube](https://www.youtube.com/@SMG4) — this project is a personal visual customization and is not affiliated with or endorsed by YouTube/Google or the channel.

[⬇️ **Download the extension source (ZIP)**](https://github.com/smg4glitch/youtube-modelization-redux/archive/refs/heads/add-visual-theme-extension.zip) · [Browse the source](https://github.com/smg4glitch/youtube-modelization-redux/tree/add-visual-theme-extension)

## Features

- Dark, light, and custom colors; local solid/image backgrounds
- Accent color and interface contrast settings
- **Apply SMG4 theme** checkbox for the bundled blue patterned theme
- **SMG4 Logo** checkbox for a local visible masthead logo replacement
- **Apply SMG4's head as loading logo** checkbox for the video-player loading spinner
- One-click **Reset to YouTube defaults**
- Local storage only; no remote scripts, analytics, tracking, or network-request code

## Install in your browser

First download the ZIP above and extract it. The browser's unpacked-extension loader needs the extracted project folder containing `manifest.json`; it does not install from the ZIP directly.

### Google Chrome

1. Open `chrome://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select the extracted `youtube-modelization-redux` folder.
4. Open the extension's **Details** page, then **Extension options**, to customize it.

### Microsoft Edge

1. Open `edge://extensions`.
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select the extracted project folder.
4. Open the extension's **Details** page, then **Extension options**.

### Mozilla Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…**.
3. Select `manifest.json` from the extracted project folder.
4. To use it again after restarting Firefox, load it again. Temporary add-ons are removed when Firefox closes; permanent distribution requires packaging/signing through Firefox's add-on process.

This source uses Manifest V3 and Chromium's `chrome.storage` API. Firefox's support and add-on installation rules can differ by version; if Firefox reports a manifest or API error, use Chrome or Edge or adapt/test a Firefox-specific build.

## Configure the look

- In the extension options, choose dark, light, or custom theme and set colors/contrast.
- Check **Apply SMG4 theme** for the included blue patterned background and coordinated colors. Turn it off to return to regular theme settings.
- For a personal wallpaper, choose **Local image** and select an image from your device (PNG, JPEG, WebP, or GIF; up to 5 MB).
- Check **SMG4 Logo** to customize only the visible YouTube masthead mark. The browser tab title, address bar, URLs, page metadata, account controls, and security UI remain unchanged.
- Check **Apply SMG4's head as loading logo** to show the included local illustration in the existing player spinner. It is not a full-page loading screen and does not change playback. Uncheck it to restore the normal player spinner.
- Choose **YouTube original appearance** under Loading appearance to disable the other optional loading styles.
- Click **Reset to YouTube defaults** to turn off all presets, clear saved custom images, and restore the original visible logo and default theme/loading appearance.

## Privacy and safety

All settings and user-selected images remain in `chrome.storage.local`. This extension does not collect or transmit user data and does not access passwords, cookies, tokens, messages, or account details. It does not intercept navigation or change sign-in, playback, recommendations, or YouTube functionality.

## Accessibility and maintenance

Settings use semantic labels and keyboard-accessible controls with visible focus states. Optional motion respects `prefers-reduced-motion`. Styles target recognizable YouTube components and should degrade gracefully if its layout changes.

## Suggested repository short description

Personal visual-only YouTube themes, local backgrounds, and SMG4-inspired logo/loading customizations for Chromium browsers.
