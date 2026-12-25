/* Tiny theme toggle: dark / light, persisted in localStorage. */
(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  if (!btn) return;

  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function current() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function apply(theme, persist) {
    root.setAttribute("data-theme", theme);
    btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    if (persist) {
      try { localStorage.setItem("theme", theme); } catch (e) { /* storage unavailable */ }
    }
  }

  apply(current(), false);

  btn.addEventListener("click", function () {
    apply(current() === "dark" ? "light" : "dark", true);
  });

  // Follow the OS preference only while the visitor has not chosen a theme manually.
  media.addEventListener("change", function (e) {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) { /* ignore */ }
    if (!saved) apply(e.matches ? "dark" : "light", false);
  });
})();
