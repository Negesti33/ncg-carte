const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const root = document.documentElement;
let preference;
try {
  preference = localStorage.getItem("ncg-theme");
} catch {}
function renderTheme() {
  root.dataset.theme = preference || (systemTheme.matches ? "night" : "day");
}
renderTheme();
systemTheme.addEventListener("change", renderTheme);
document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("button").addEventListener("click", () => {
    preference = root.dataset.theme === "night" ? "day" : "night";
    renderTheme();
    try {
      localStorage.setItem("ncg-theme", preference);
    } catch {}
  });
});
