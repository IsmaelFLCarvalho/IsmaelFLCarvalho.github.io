"use strict";
/* Executado no head: estado inicial estável antes da primeira apresentação.
   Se o ficheiro não carregar ou JS estiver desativado, o menu fica visível. */
(() => {
  document.documentElement.classList.add("js");
  const desktop = window.matchMedia("(min-width: 64rem)");
  function setMenu(open, restoreFocus = false) {
    const toggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#site-navigation");
    if (!toggle || !navigation) return;
    navigation.toggleAttribute("data-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu principal" : "Abrir menu principal");
    if (restoreFocus) toggle.focus();
  }
  document.addEventListener("click", (event) => {
    const toggle = event.target.closest(".menu-toggle");
    if (toggle) setMenu(toggle.getAttribute("aria-expanded") !== "true");
    else if (event.target.closest("#site-navigation a") && !desktop.matches) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    const toggle = document.querySelector(".menu-toggle");
    if (event.key === "Escape" && !desktop.matches && toggle?.getAttribute("aria-expanded") === "true") setMenu(false, true);
  });
  desktop.addEventListener("change", () => {
    const toggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#site-navigation");
    if (!toggle || !navigation) return;
    const focusOnToggle = document.activeElement === toggle;
    const focusInside = navigation.contains(document.activeElement);
    setMenu(false, !desktop.matches && focusInside);
    if (desktop.matches && focusOnToggle) (navigation.querySelector('[aria-current="page"]') || navigation.querySelector('a'))?.focus();
  });
})();
