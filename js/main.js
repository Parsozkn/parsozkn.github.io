/* Pars v3 — bağımlılıksız, harici istek yapmayan JS. */
(function () {
  "use strict";
  var EPOSTA = "ankoralinux@proton.me";
  var root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var azHareket = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Tema ---------- */
  var temaBtn = $("#temaBtn");
  function temaUygula(t) {
    root.setAttribute("data-theme", t);
    temaBtn.setAttribute("aria-label", t === "dark" ? "Açık temaya geç" : "Koyu temaya geç");
    var meta = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < meta.length; i++) meta[i].setAttribute("content", t === "dark" ? "#0f0f0e" : "#f2f0eb");
  }
  temaUygula(root.getAttribute("data-theme") || "light");
  temaBtn.addEventListener("click", function () {
    var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    temaUygula(t);
    try { localStorage.setItem("tema", t); } catch (e) {}
  });

  /* ---------- Saat (İstanbul) ---------- */
  var saatEl = $("#saat");
  var fmt;
  try { fmt = new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" }); } catch (e) { fmt = null; }
  function saat() { if (fmt) saatEl.textContent = fmt.format(new Date()); }
  saat(); setInterval(saat, 15000);
  $("#yil").textContent = String(new Date().getFullYear());

  /* ---------- Bar + mobil menü ---------- */
  var bar = $("#bar"), nav = $("#nav"), menuBtn = $("#menuBtn");
  function kaydir() { bar.classList.toggle("scrolled", window.scrollY > 8); }
  kaydir(); window.addEventListener("scroll", kaydir, { passive: true });
  function menu(ac) {
    nav.classList.toggle("open", ac);
    menuBtn.setAttribute("aria-expanded", String(ac));
    menuBtn.setAttribute("aria-label", ac ? "Menüyü kapat" : "Menüyü aç");
  }
  menuBtn.addEventListener("click", function () { menu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });

  /* ---------- Aktif bölüm ---------- */
  var linkler = $$(".nav a");
  if ("IntersectionObserver" in window) {
    var bolumIO = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (!g.isIntersecting) return;
        linkler.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + g.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { bolumIO.observe(s); });

    /* Görünme */
    var revIO = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (g.isIntersecting) { g.target.classList.add("in"); revIO.unobserve(g.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 4, 3) * 60) + "ms";
      revIO.observe(el);
    });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- E-posta kopyala ---------- */
  var toast = $("#toast"), toastZ;
  function bildir(m) {
    toast.textContent = m; toast.classList.add("show");
    clearTimeout(toastZ); toastZ = setTimeout(function () { toast.classList.remove("show"); }, 2000);
  }
  $("#kopyala").addEventListener("click", function () {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EPOSTA).then(function () { bildir("Adres kopyalandı"); }, function () { bildir(EPOSTA); });
    } else { bildir(EPOSTA); }
  });

  /* ---------- Orkestrasyon simülasyonu ---------- */
  var logEl = $("#log"), durum = $("#orchState");
  var ajan = {};
  $$("#agents li").forEach(function (li) { ajan[li.getAttribute("data-agent")] = li; });

  // [gecikme ms, ajan, ajan durumu, log satırı (parçalar)]
  var senaryo = [
    [300,  "planner",  "run",  [["a","planner"],["","hedef: ankora-5.0.7 sürümü"]]],
    [900,  "planner",  "run",  [["a","planner"],["","6 görev çıkarıldı → "],["w","kuyruk"]]],
    [700,  "planner",  "ok",   [["a","planner"],["","bağımlılık grafiği hazır "],["g","✓"]]],
    [500,  "builder",  "run",  [["a","builder"],["","debootstrap excalibur · sysvinit"]]],
    [1100, "builder",  "run",  [["a","builder"],["","ayaz-de derleniyor (cargo --release)"]]],
    [900,  "secscan",  "run",  [["a","sec-scan"],["","SBOM üretiliyor…"]]],
    [1000, "secscan",  "run",  [["a","sec-scan"],["","1 284 paket · "],["g","0 kritik"],["",", "],["y","2 orta CVE"]]],
    [800,  "builder",  "run",  [["a","builder"],["","istek: "],["w","curl … | sh"]]],
    [600,  "policy",   "deny", [["a","policy"],["r","✕ reddedildi"],["",": beyaz liste dışı komut"]]],
    [800,  "secscan",  "ok",   [["a","sec-scan"],["","yamalar uygulandı "],["g","✓"]]],
    [700,  "builder",  "ok",   [["a","builder"],["","ankora-5.0.7.0-amd64.iso "],["g","✓"]]],
    [600,  "policy",   "run",  [["a","policy"],["","yayın onayı bekleniyor → "],["w","insan"]]],
    [1100, "policy",   "ok",   [["a","policy"],["","onaylandı: pars "],["g","✓"]]],
    [600,  "reviewer", "run",  [["a","reviewer"],["","sha256 + gpg imza doğrulanıyor"]]],
    [1000, "reviewer", "ok",   [["a","reviewer"],["","imza geçerli · diff temiz "],["g","✓"]]],
    [700,  null,       null,   [["a","orkestra"],["g","yayına hazır"],["",""]]]
  ];

  var t0 = 0, adim = 0, zaman;
  function sure() {
    var s = ((Date.now() - t0) / 1000).toFixed(1);
    return ("    " + s).slice(-5) + "s";
  }
  function satir(parcalar) {
    var p = document.createElement("p");
    var t = document.createElement("span"); t.className = "t"; t.textContent = sure(); p.appendChild(t);
    parcalar.forEach(function (x) {
      var s = document.createElement("span");
      if (x[0]) s.className = x[0];
      s.textContent = x[1];
      p.appendChild(s);
    });
    logEl.appendChild(p);
    while (logEl.children.length > 12) logEl.removeChild(logEl.firstChild);
  }
  var etiket = { run: "çalışıyor", ok: "tamam", deny: "engelledi" };
  function ajanDurum(ad, d) {
    var li = ajan[ad]; if (!li) return;
    li.classList.remove("run", "ok", "deny");
    if (d) li.classList.add(d);
    li.querySelector("i").textContent = d ? etiket[d] : "bekliyor";
  }
  function sifirla() {
    Object.keys(ajan).forEach(function (k) { ajanDurum(k, null); });
    logEl.textContent = "";
    durum.className = "orch-state"; durum.textContent = "hazırlanıyor";
    adim = 0; t0 = Date.now();
  }
  function ilerle() {
    if (adim >= senaryo.length) {
      durum.className = "orch-state done"; durum.textContent = "tamamlandı";
      zaman = setTimeout(function () { sifirla(); zaman = setTimeout(ilerle, 900); }, 4200);
      return;
    }
    var s = senaryo[adim++];
    zaman = setTimeout(function () {
      if (adim === 1) { durum.className = "orch-state run"; durum.textContent = "çalışıyor"; }
      // policy reddi sonrası builder çalışmaya devam eder
      if (s[1]) ajanDurum(s[1], s[2]);
      if (s[1] === "policy" && s[2] === "deny") ajanDurum("builder", "run");
      satir(s[3]);
      ilerle();
    }, s[0]);
  }

  if (azHareket) {
    // Hareket azaltılmışsa son durumu statik göster.
    t0 = Date.now() - 14200;
    senaryo.forEach(function (s) { if (s[1]) ajanDurum(s[1], s[2]); });
    ajanDurum("policy", "ok");
    senaryo.slice(-10).forEach(function (s) { satir(s[3]); });
    durum.className = "orch-state done"; durum.textContent = "tamamlandı";
  } else {
    sifirla();
    var orch = $(".orch");
    // Ekran dışındayken simülasyonu duraklat.
    if ("IntersectionObserver" in window) {
      var calisiyor = false;
      new IntersectionObserver(function (g) {
        if (g[0].isIntersecting && !calisiyor) { calisiyor = true; sifirla(); ilerle(); }
        else if (!g[0].isIntersecting && calisiyor) { calisiyor = false; clearTimeout(zaman); }
      }).observe(orch);
    } else { ilerle(); }
  }
})();
