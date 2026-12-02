"use strict";
(function () {
  function matches(text, discipline, status, query, selectedDiscipline, selectedStatus) {
    const tokens = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const haystack = (text + " " + discipline).toLowerCase();
    return (!selectedDiscipline || discipline === selectedDiscipline) &&
      (!selectedStatus || status === selectedStatus) &&
      tokens.every(token => haystack.includes(token));
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { matches };
  if (typeof document === "undefined") return;
  const controls = document.getElementById("archive-controls");
  if (!controls) return;
  const search = document.getElementById("archive-search");
  const discipline = document.getElementById("archive-discipline");
  const status = document.getElementById("archive-status");
  const reset = document.getElementById("archive-reset");
  const count = document.getElementById("archive-count");
  const empty = document.getElementById("archive-empty");
  const items = Array.from(document.querySelectorAll("[data-problem]"));
  const groups = Array.from(document.querySelectorAll("[data-group]"));
  function update() {
    let visible = 0;
    for (const item of items) {
      item.hidden = !matches(item.textContent, item.dataset.discipline, item.dataset.status, search.value, discipline.value, status.value);
      if (!item.hidden) visible++;
    }
    for (const group of groups) {
      group.hidden = !Array.from(group.querySelectorAll("[data-problem]")).some(item => !item.hidden);
    }
    count.textContent = visible + " of " + items.length + " questions";
    empty.hidden = visible !== 0;
  }
  controls.hidden = false;
  search.addEventListener("input", update);
  discipline.addEventListener("change", update);
  status.addEventListener("change", update);
  reset.addEventListener("click", () => {
    search.value = "";
    discipline.value = "";
    status.value = "";
    update();
    search.focus();
  });
  update();
})();
