"use strict";
(() => {
  const tools = document.querySelector(".pra-tools");
  const search = document.querySelector("#pra-search");
  const area = document.querySelector("#pra-area");
  const reset = document.querySelector("#pra-reset");
  const count = document.querySelector("#pra-count");
  const empty = document.querySelector("#pra-empty");
  const entries = [...document.querySelectorAll(".pra-entry")];
  if (!tools || !search || !area || !reset || !count || !empty || !entries.length) return;
  const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-PT");
  const index = new Map(entries.map(entry => [entry, normalize(entry.textContent)]));
  function filter() {
    const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    entries.forEach(entry => {
      const matches = (!area.value || entry.dataset.area === area.value) && words.every(word => index.get(entry).includes(word));
      entry.hidden = !matches;
      if (matches) visible++;
    });
    count.textContent = `${visible} de ${entries.length} reflexões`;
    empty.hidden = visible !== 0;
  }
  function clear() { search.value = ""; area.value = ""; filter(); }
  function revealAnchor() {
    const id = decodeURIComponent(location.hash.slice(1));
    const target = entries.find(entry => entry.id === id);
    if (target && target.hidden) { clear(); target.scrollIntoView(); }
  }
  search.addEventListener("input", filter);
  area.addEventListener("change", filter);
  reset.addEventListener("click", () => { clear(); search.focus(); });
  window.addEventListener("hashchange", revealAnchor);
  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#pra-"]');
    if (!link) return;
    const target = entries.find(entry => `#${entry.id}` === link.getAttribute("href"));
    if (target && target.hidden) clear();
  });
  tools.hidden = false;
  filter();
  revealAnchor();
})();
