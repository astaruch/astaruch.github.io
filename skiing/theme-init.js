/* The stored colour choice (src/app/theme.ts), applied before the first paint so the page never flashes the other colours.
   A file of its own, loaded by a classic script in index.html's <head>, because the page's CSP allows no inline script. */
(function () {
  try {
    var theme = localStorage.getItem("theme");
    if (theme === "light" || theme === "dark") document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();
