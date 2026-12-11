// Theme, dark vs light
(() => {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function applySystemTheme() {
    document.documentElement.setAttribute(
      "data-bs-theme",
      mediaQuery.matches ? "dark" : "light"
    );
  }

  applySystemTheme();

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", applySystemTheme);
  } else if (typeof mediaQuery.addListener === "function") {
    mediaQuery.addListener(applySystemTheme);
  }
})();
