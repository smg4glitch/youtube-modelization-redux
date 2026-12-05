(() => {
  "use strict";
  const DEFAULTS = {
    theme: "dark", backgroundMode: "solid", backgroundColor: "#0f0f0f",
    backgroundImage: null, accentColor: "#ff0033", contrast: "normal",
    logoImage: null, smg4LogoEnabled: false, smg4ThemeEnabled: false,
    smg4LoadingLogoEnabled: false, loading: "none"
  };
  const form = document.querySelector("#settings-form");
  const status = document.querySelector("#status");

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);
      if (file.size > 5 * 1024 * 1024) return reject(new Error("Please choose an image smaller than 5 MB."));
      if (!file.type.startsWith("image/")) return reject(new Error("Please choose an image file."));
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error("Could not read that image."));
      reader.readAsDataURL(file);
    });
  }
  function setStatus(message, isError = false) {
    status.textContent = message;
    status.style.color = isError ? "#ff9da8" : "#c9d4ee";
  }
  async function populate() {
    try {
      const settings = { ...DEFAULTS, ...await chrome.storage.local.get(DEFAULTS) };
      const theme = form.querySelector(`[name="theme"][value="${settings.theme}"]`);
      if (theme) theme.checked = true;
      for (const key of ["backgroundMode", "backgroundColor", "accentColor", "contrast", "loading", "smg4LogoEnabled", "smg4ThemeEnabled", "smg4LoadingLogoEnabled"]) {
        if (form.elements[key].type === "checkbox") form.elements[key].checked = Boolean(settings[key]);
        else form.elements[key].value = settings[key];
      }
    } catch { setStatus("Settings could not be loaded.", true); }
  }

  // Preset switches save immediately and update already-open YouTube tabs.
  for (const control of [form.elements.smg4LogoEnabled, form.elements.smg4ThemeEnabled, form.elements.smg4LoadingLogoEnabled]) {
    control.addEventListener("change", async (event) => {
      try {
        await chrome.storage.local.set({ [event.currentTarget.name]: event.currentTarget.checked });
        const label = event.currentTarget.nextElementSibling.textContent;
        setStatus(`${label} ${event.currentTarget.checked ? "enabled" : "disabled"}.`);
      } catch { setStatus("The preset setting could not be saved.", true); }
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
      const data = new FormData(form);
      const existing = { ...DEFAULTS, ...await chrome.storage.local.get(DEFAULTS) };
      const backgroundFile = form.elements.backgroundImage.files[0];
      const logoFile = form.elements.logoImage.files[0];
      await chrome.storage.local.set({
        theme: data.get("theme") || "dark",
        backgroundMode: data.get("backgroundMode") || "solid",
        backgroundColor: data.get("backgroundColor") || "#0f0f0f",
        backgroundImage: backgroundFile ? await readFileAsDataUrl(backgroundFile) : existing.backgroundImage,
        accentColor: data.get("accentColor") || "#ff0033",
        contrast: data.get("contrast") || "normal",
        logoImage: logoFile ? await readFileAsDataUrl(logoFile) : existing.logoImage,
        smg4LogoEnabled: form.elements.smg4LogoEnabled.checked,
        smg4ThemeEnabled: form.elements.smg4ThemeEnabled.checked,
        smg4LoadingLogoEnabled: form.elements.smg4LoadingLogoEnabled.checked,
        loading: data.get("loading") || "none"
      });
      setStatus("Settings saved locally.");
    } catch (error) { setStatus(error.message || "Settings could not be saved.", true); }
  });

  document.querySelector("#remove-logo").addEventListener("click", async () => {
    form.elements.logoImage.value = "";
    try {
      await chrome.storage.local.set({ logoImage: null, smg4LogoEnabled: false });
      form.elements.smg4LogoEnabled.checked = false;
      setStatus("Custom logo removed; the original YouTube logo is restored.");
    } catch { setStatus("The logo setting could not be updated.", true); }
  });

  document.querySelector("#reset-defaults").addEventListener("click", async () => {
    try {
      await chrome.storage.local.set(DEFAULTS);
      form.reset();
      form.querySelector('[name="theme"][value="dark"]').checked = true;
      for (const [key, value] of Object.entries(DEFAULTS)) {
        if (form.elements[key] && form.elements[key].type !== "file") form.elements[key].value = value;
      }
      setStatus("Reset to YouTube defaults.");
    } catch { setStatus("Settings could not be reset.", true); }
  });
  populate();
})();
