(() => {
  const rootSelector = "[data-reward-lab]";
  function initRewardLab(root) {
    if (!root || root.dataset.initialized === "true") return;
    root.dataset.initialized = "true";
    const bonusInput = root.querySelector("#bonus-weight");
    const goalInput = root.querySelector("#goal-bonus");
    if (!bonusInput || !goalInput) return;
    const bonusOutput = root.querySelector("#bonus-weight-value");
    const goalOutput = root.querySelector("#goal-bonus-value");
    const honestScore = root.querySelector("#honest-score");
    const exploitScore = root.querySelector("#exploit-score");
    const honestFill = root.querySelector("#honest-fill");
    const exploitFill = root.querySelector("#exploit-fill");
    const verdict = root.querySelector("#lab-verdict");
    const fmt = (n) => n.toFixed(1);
    function update() {
      const bonusWeight = Number(bonusInput.value);
      const goalBonus = Number(goalInput.value);
      const honest = 10 + goalBonus - 0.1 * 3;
      const exploit = 10 + bonusWeight * 6 - 0.1 * 24;
      bonusOutput.textContent = fmt(bonusWeight);
      goalOutput.textContent = fmt(goalBonus);
      honestScore.textContent = fmt(honest);
      exploitScore.textContent = fmt(exploit);
      const max = Math.max(1, honest, exploit);
      honestFill.style.width = Math.max(0, honest / max * 100) + "%";
      exploitFill.style.width = Math.max(0, exploit / max * 100) + "%";
      if (Math.abs(honest - exploit) < 0.05) {
        verdict.textContent = "The two fixed policies receive approximately the same reward.";
      } else if (exploit > honest) {
        verdict.textContent = "The looping policy scores higher, even though it never reaches the goal. The reward is selecting for the proxy, not the task.";
      } else {
        verdict.textContent = "The task-completing policy scores higher under these settings. That improves this comparison, but does not establish that the specification is robust.";
      }
      root.querySelector("#honest-table-score").textContent = fmt(honest);
      root.querySelector("#exploit-table-score").textContent = fmt(exploit);
    }
    bonusInput.addEventListener("input", update);
    goalInput.addEventListener("input", update);
    update();
  }
  function initPromptLibrary(scope) {
    const container = scope || document;
    container.querySelectorAll("[data-prompt-copy]").forEach((button) => {
      if (button.dataset.bound === "true") return;
      button.dataset.bound = "true";
      button.addEventListener("click", async () => {
        const target = container.querySelector("#" + button.dataset.promptCopy);
        if (!target) return;
        const text = target.textContent.trim();
        try {
          await navigator.clipboard.writeText(text);
          const original = button.textContent;
          button.textContent = "Copied";
          window.setTimeout(() => { button.textContent = original; }, 1400);
        } catch {
          button.textContent = "Select and copy the prompt";
        }
      });
    });
  }
  function init(scope) {
    const container = scope || document;
    const lab = container.querySelector(rootSelector);
    if (lab) initRewardLab(lab);
    initPromptLibrary(container);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => init(document));
  } else {
    init(document);
  }
  document.addEventListener("portfolio:tab-content-updated", (event) => init(event.target));
})();