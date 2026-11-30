// Mobilmenü nyitása és zárása (billentyűzettel és Esc-kel is)
(function () {
  var gomb = document.querySelector(".menugomb");
  var menu = document.getElementById("fomenu");
  if (!gomb || !menu) return;
  function allit(nyitva) {
    gomb.setAttribute("aria-expanded", String(nyitva));
    menu.classList.toggle("nyitva", nyitva);
  }
  gomb.addEventListener("click", function () {
    allit(gomb.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("nyitva")) {
      allit(false);
      gomb.focus();
    }
  });
})();
