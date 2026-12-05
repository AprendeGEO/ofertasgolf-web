// Solo mejora la experiencia: el contenido ya está en el HTML.
document.querySelectorAll("select.ordenar").forEach(function (sel) {
  sel.addEventListener("change", function () {
    var lista = document.querySelector("main.lista");
    var items = Array.prototype.slice.call(lista.querySelectorAll("article.c"));
    var k = sel.value;
    items.sort(function (a, b) {
      if (k === "puntos") return b.dataset.puntos - a.dataset.puntos;
      if (k === "dto") return b.dataset.dto - a.dataset.dto;
      if (k === "precio") return a.dataset.precio - b.dataset.precio;
      return b.dataset.fecha.localeCompare(a.dataset.fecha);
    });
    items.forEach(function (i) { lista.appendChild(i); });
  });
});
