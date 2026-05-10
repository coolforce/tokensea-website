const languageSelect = document.querySelector("#language-select");
const panels = document.querySelectorAll(".code-panel");

languageSelect?.addEventListener("change", () => {
  const target = languageSelect.value;

  panels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === target);
  });
});