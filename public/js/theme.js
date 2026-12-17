(function () {
  var d = document.documentElement;
  d.classList.add("js");
  var t = "dark";
  try {
    var saved = localStorage.getItem("tema");
    if (saved === "light" || saved === "dark") t = saved;
  } catch (e) {}
  d.setAttribute("data-theme", t);
})();
