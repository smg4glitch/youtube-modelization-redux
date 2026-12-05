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
    loading: "none"
  };

  const form = document.querySelector("#settings-form");
  const status = document.querySelector("#status");

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);
      if (file.size > 5 * 1024 * 1024) {
        reject(new Error("Please choose an image smaller than 5 MB."));
        return;
      }
      if (!file.type.startsWith("image/")) {
        reject(new Error("Please choose an image file."));
        return;
      }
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
      form.elements.backgroundMode.value = settings.backgroundMode;
      form.elements.backgroundColor.value = settings.backgroundColor;
      form.elements.accentColor.value = settings.accentColor;
      form.elements.contrast.value = settings.contrast;
      form.elements.loading.value = settings.loading;
      form.elements.smg4LogoEnabled.checked = Boolean(settings.smg4LogoEnabled);
    } catch {
      setStatus("Settings could not be loaded.", true);
    }
  }

  // Store the preset switch immediately so an open YouTube tab updates without a save/reload step.
  form.elements.smg4LogoEnabled.addEventListener("change", async (event) => {
    try {
      await chrome.storage.local.set({ smg4LogoEnabled: event.currentTarget.checked });
      setStatus(event.currentTarget.checked ? "SMG4 Logo enabled." : "SMG4 Logo disabled.");
    } catch {
      setStatus("The logo setting could not be saved.", true);
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      const data = new FormData(form);
      const existing = { ...DEFAULTS, ...await chrome.storage.local.get(DEFAULTS) };
      const backgroundFile = form.elements.backgroundImage.files[0];
      const logoFile = form.elements.logoImage.files[0];

      const backgroundImage = backgroundFile
        ? await readFileAsDataUrl(backgroundFile)
        : existing.backgroundImage;
      const logoImage = logoFile
        ? await readFileAsDataUrl(logoFile)
        : existing.logoImage;

      const settings = {
        theme: data.get("theme") || "dark",
        backgroundMode: data.get("backgroundMode") || "solid",
        backgroundColor: data.get("backgroundColor") || "#0f0f0f",
        backgroundImage,
        accentColor: data.get("accentColor") || "#ff0033",
        contrast: data.get("contrast") || "normal",
        logoImage,
        smg4LogoEnabled: form.elements.smg4LogoEnabled.checked,
        loading: data.get("loading") || "none"
      };

      await chrome.storage.local.set(settings);
      setStatus("Settings saved locally.");
    } catch (error) {
      setStatus(error.message || "Settings could not be saved.", true);
    }
  });

  document.querySelector("#remove-logo").addEventListener("click", async () => {
    form.elements.logoImage.value = "";
    try {
      await chrome.storage.local.set({ logoImage: null, smg4LogoEnabled: false });
      form.elements.smg4LogoEnabled.checked = false;
      setStatus("Custom logo removed; the original YouTube logo is restored.");
    } catch {
      setStatus("The logo setting could not be updated.", true);
    }
  });

  document.querySelector("#reset-defaults").addEventListener("click", async () => {
    try {
      await chrome.storage.local.set(DEFAULTS);
      form.reset();
      form.querySelector('[name="theme"][value="dark"]').checked = true;
      form.elements.backgroundMode.value = DEFAULTS.backgroundMode;
      form.elements.backgroundColor.value = DEFAULTS.backgroundColor;
      form.elements.accentColor.value = DEFAULTS.accentColor;
      form.elements.contrast.value = DEFAULTS.contrast;
      form.elements.loading.value = DEFAULTS.loading;
      setStatus("Reset to YouTube defaults.");
    } catch {
      setStatus("Settings could not be reset.", true);
    }
  });

  populate();
})();
