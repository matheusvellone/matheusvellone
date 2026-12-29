// Runs in <head>, so the saved theme applies before the first paint.
const root = document.documentElement;
const stored = () => { try { return localStorage.getItem("light"); } catch { return null; } };
const apply = (light) => { root.dataset.light = light; };
apply(stored() ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "off" : "on"));
document.addEventListener("click", (event) => {
  if (!event.target.closest("[data-lamp]")) return;
  apply(root.dataset.light === "on" ? "off" : "on");
  try { localStorage.setItem("light", root.dataset.light); } catch {}
});
