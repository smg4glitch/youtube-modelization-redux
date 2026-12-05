(() => {
  "use strict";

  const DEFAULTS = {
    theme: "dark",
    backgroundMode: "solid",
    backgroundColor: "#0f0f0f",
    backgroundImage: null,
    accentColor: "#ff0033",
    contrast: "normal",
    logoImage: null,
    smg4LogoEnabled: false,
    smg4ThemeEnabled: false,
    loading: "none"
  };

  let currentSettings = { ...DEFAULTS };

  function applySettings(settings) {
    currentSettings = { ...DEFAULTS, ...settings };
    const root = document.documentElement;
    const body = document.body;
    if (!body) return;

    body.setAttribute("ymr-active", "true");
    const theme = currentSettings.theme;
    const dark = theme === "dark";
    const custom = theme === "custom";
    const background = custom ? currentSettings.backgroundColor : dark ? "#0f0f0f" : "#ffffff";
    const panel = custom ? (currentSettings.panelColor || "#181818") : dark ? "#181818" : "#f4f4f4";
    const text = dark || custom ? "#f1f1f1" : "#0f0f0f";
    const muted = dark || custom ? "#aaaaaa" : "#606060";

    root.style.setProperty("--ymr-bg", background);
    root.style.setProperty("--ymr-panel", panel);
    root.style.setProperty("--ymr-text", text);
    root.style.setProperty("--ymr-muted", muted);
    root.style.setProperty("--ymr-accent", currentSettings.accentColor);

    if (currentSettings.backgroundMode === "image" && currentSettings.backgroundImage) {
      body.style.backgroundImage = `url("${currentSettings.backgroundImage}")`;
      body.style.backgroundSize = "cover";
      body.style.backgroundAttachment = "fixed";
      body.style.backgroundPosition = "center";
    } else {
      body.style.backgroundImage = "none";
    }

    body.setAttribute("ymr-contrast", currentSettings.contrast);
    body.toggleAttribute("ymr-smg4-theme", Boolean(currentSettings.smg4ThemeEnabled));

    // Preset logo takes precedence; otherwise, use the user's locally selected image.
    const logo = currentSettings.smg4LogoEnabled
      ? chrome.runtime.getURL("assets/smg4-logo.svg")
      : currentSettings.logoImage;
    if (logo) {
      root.style.setProperty("--ymr-logo", `url("${logo}")`);
      body.setAttribute("ymr-logo-active", "true");
    } else {
      body.removeAttribute("ymr-logo-active");
      root.style.removeProperty("--ymr-logo");
    }

    if (["pulse", "progress"].includes(currentSettings.loading)) {
      body.setAttribute("ymr-loading", currentSettings.loading);
    } else {
      body.removeAttribute("ymr-loading");
    }
    root.dataset.ymrTheme = theme;
  }

  chrome.storage.local.get(DEFAULTS, (stored) => {
    if (chrome.runtime.lastError) return;
    applySettings(stored);
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== "local") return;
    const changed = {};
    for (const [key, change] of Object.entries(changes)) changed[key] = change.newValue;
    applySettings({ ...currentSettings, ...changed });
  });

  const observer = new MutationObserver(() => {
    if (document.body && document.body.getAttribute("ymr-active") !== "true") {
      applySettings(currentSettings);
    }
  });
  if (document.documentElement) observer.observe(document.documentElement, { childList: true, subtree: true });
})();
