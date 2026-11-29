export const BRIGHTNESS_STORAGE_KEY = "throttlefest-background-brightness";

// Run synchronously in <head>, before the background can paint.
export const brightnessInitScript = `
  document.documentElement.style.setProperty('--bg-dim', '0');
  try {
    var brightness = Number(localStorage.getItem(${JSON.stringify(BRIGHTNESS_STORAGE_KEY)}));
    if (Number.isFinite(brightness) && brightness >= 50 && brightness <= 100 && brightness % 5 === 0) {
      document.documentElement.style.setProperty('--bg-dim', String(1 - brightness / 100));
    }
  } catch {}
`;
