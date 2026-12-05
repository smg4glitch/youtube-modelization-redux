(() => {
  "use strict";
  const DEFAULTS = {
    theme: "dark", backgroundMode: "solid", backgroundColor: "#0f0f0f",
    backgroundImage: null, accentColor: "#ff0033", contrast: "normal",
    logoImage: null, smg4LogoEnabled: false, smg4ThemeEnabled: false,
    smg4LoadingLogoEnabled: false, loading: "none"
  };
  let currentSettings = { ...DEFAULTS };

  function applySettings(settings) {
    currentSettings = { ...DEFAULTS, ...settings };
    const root = document.documentElement;
    const body = document.body;
    if (!root || !body) return;

    body.setAttribute("ymr-active", "true");
    const theme = currentSettings.theme;
    const dark = theme === "dark";
    const custom = theme === "custom";
    const background = custom ? currentSettings.backgroundColor : dark ? "#0f0f0f" : "#ffffff";
    const panel = custom ? (currentSettings.panelColor || "#181818") : dark ? "#181818" : "#f4f4f4";
    root.style.setProperty("--ymr-bg", background);
    root.style.setProperty("--ymr-panel", panel);
    root.style.setProperty("--ymr-text", dark || custom ? "#f1f1f1" : "#0f0f0f");
    root.style.setProperty("--ymr-muted", dark || custom ? "#aaaaaa" : "#606060");
    root.style.setProperty("--ymr-accent", currentSettings.accentColor);

    if (currentSettings.backgroundMode === "image" && currentSettings.backgroundImage) {
      body.style.backgroundImage = `url("${currentSettings.backgroundImage}")`;
      body.style.backgroundSize = "cover";
      body.style.backgroundAttachment = "fixed";
      body.style.backgroundPosition = "center";
    } else if (!currentSettings.smg4ThemeEnabled) {
      body.style.backgroundImage = "none";
    }

    body.setAttribute("ymr-contrast", currentSettings.contrast);
    if (currentSettings.smg4ThemeEnabled) {
      body.setAttribute("ymr-smg4-theme", "true");
      root.style.setProperty("--ymr-smg4-wallpaper", `url("${chrome.runtime.getURL("assets/smg4-pattern.svg")}")`);
    } else {
      body.removeAttribute("ymr-smg4-theme");
      root.style.removeProperty("--ymr-smg4-wallpaper");
    }

    // Preset logo takes precedence; otherwise, use the user's local image.
    const logo = currentSettings.smg4LogoEnabled ? chrome.runtime.getURL("assets/smg4-logo.svg") : currentSettings.logoImage;
    if (logo) {
      root.style.setProperty("--ymr-logo", `url("${logo}")`);
      body.setAttribute("ymr-logo-active", "true");
    } else {
      body.removeAttribute("ymr-logo-active");
      root.style.removeProperty("--ymr-logo");
    }

    // Apply the head only to YouTube's existing video-player spinner.
    if (currentSettings.smg4LoadingLogoEnabled) {
      root.style.setProperty("--ymr-loading-logo", `url("${chrome.runtime.getURL("assets/smg4-loading-head.svg")}")`);
      body.setAttribute("ymr-loading-logo", "true");
    } else {
      body.removeAttribute("ymr-loading-logo");
      root.style.removeProperty("--ymr-loading-logo");
    }
    if (["pulse", "progress"].includes(currentSettings.loading)) body.setAttribute("ymr-loading", currentSettings.loading);
    else body.removeAttribute("ymr-loading");
    root.dataset.ymrTheme = theme;
  }

  chrome.storage.local.get(DEFAULTS, (stored) => {
    if (!chrome.runtime.lastError) applySettings(stored);
  });
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    const changed = {};
    for (const [key, change] of Object.entries(changes)) changed[key] = change.newValue;
    applySettings({ ...currentSettings, ...changed });
  });

  // Keep the visual settings applied if YouTube rebuilds document.body during navigation.
  const observer = new MutationObserver(() => {
    if (document.body && document.body.getAttribute("ymr-active") !== "true") applySettings(currentSettings);
  });
  if (document.documentElement) observer.observe(document.documentElement, { childList: true, subtree: true });
})();
