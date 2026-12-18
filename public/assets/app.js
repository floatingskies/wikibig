// Wiki BigLinux: melhorias leves e progressivas.
// - marca o item certo do menu em subpáginas;
// - filtra e busca no catálogo de apps.
(function () {
  "use strict";

  // Menu ativo em subpáginas (ex.: /apps/bigcontrolcenter).
  var path = window.location.pathname.replace(/\/+$/, "") || "/";
  var links = document.querySelectorAll(".site-nav a");
  links.forEach(function (link) {
    var target = new URL(link.href, window.location.origin).pathname.replace(/\/+$/, "") || "/";
    if (target !== "/" && (path === target || path.indexOf(target + "/") === 0)) {
      links.forEach(function (other) {
        other.classList.remove("active");
        other.removeAttribute("aria-current");
      });
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Filtro e busca do catálogo de apps.
  var grid = document.getElementById("app-grid");
  if (!grid) {
    return;
  }
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".app-card"));
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var search = document.getElementById("app-search");
  var count = document.getElementById("app-count");
  var activeCategory = "Todos";

  function applyFilters() {
    var term = (search && search.value ? search.value : "").trim().toLowerCase();
    var visible = 0;
    cards.forEach(function (card) {
      var category = card.getAttribute("data-category") || "";
      var haystack = (card.textContent || "").toLowerCase();
      var matchCategory = activeCategory === "Todos" || category === activeCategory;
      var matchTerm = !term || haystack.indexOf(term) !== -1;
      var show = matchCategory && matchTerm;
      card.classList.toggle("is-hidden", !show);
      if (show) {
        visible += 1;
      }
    });
    if (count) {
      count.textContent = visible === 1 ? "1 app encontrado" : visible + " apps encontrados";
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeCategory = button.getAttribute("data-filter") || "Todos";
      buttons.forEach(function (other) {
        other.classList.remove("active");
        other.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      applyFilters();
    });
  });

  if (search) {
    search.addEventListener("input", applyFilters);
  }
  applyFilters();
})();
