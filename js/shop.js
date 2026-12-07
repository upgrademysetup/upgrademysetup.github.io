// Filters product tiles by section, price range (tier) and search text.
document.addEventListener("DOMContentLoaded", () => {
  const root = document.querySelector("[data-filter-root]");
  if (!root) return;
  const tiles = [...root.querySelectorAll(".prod")];
  const chips = [...root.querySelectorAll(".chips button")];
  const search = root.querySelector("[data-search]");
  const count = root.querySelector("[data-count]");
  const empty = root.querySelector("[data-empty]");
  const state = { cat: null, tier: null, q: "" };

  const params = new URLSearchParams(location.search);
  if (search && params.get("q")) {
    search.value = params.get("q");
    state.q = search.value.trim().toLowerCase();
  }

  function apply() {
    let shown = 0;
    const words = state.q.split(/\s+/).filter(Boolean);
    for (const t of tiles) {
      const ok = (!state.cat || t.dataset.cat === state.cat) &&
                 (!state.tier || t.dataset.tier === state.tier) &&
                 words.every(w => t.dataset.text.includes(w));
      t.hidden = !ok;
      if (ok) shown++;
    }
    if (count) count.textContent = shown;
    if (empty) empty.hidden = shown !== 0;
    chips.forEach(c => c.classList.toggle("on", Boolean(
      ("all" in c.dataset && !state.cat && !state.tier) ||
      (c.dataset.cat && c.dataset.cat === state.cat) ||
      (c.dataset.tier && c.dataset.tier === state.tier))));
  }

  chips.forEach(c => c.addEventListener("click", () => {
    if ("all" in c.dataset) { state.cat = null; state.tier = null; }
    else if (c.dataset.cat) state.cat = state.cat === c.dataset.cat ? null : c.dataset.cat;
    else if (c.dataset.tier) state.tier = state.tier === c.dataset.tier ? null : c.dataset.tier;
    apply();
  }));
  if (search) search.addEventListener("input", () => { state.q = search.value.trim().toLowerCase(); apply(); });
  apply();
});
