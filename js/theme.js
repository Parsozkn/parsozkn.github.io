/* Tema, ilk boyamadan önce uygulanır (yanıp sönmeyi önler). */
(function () {
  var d = document.documentElement;
  d.classList.add("js");
  var t = null;
  try { t = localStorage.getItem("tema"); } catch (e) {}
  if (t !== "dark" && t !== "light") {
    t = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  d.setAttribute("data-theme", t);
})();
