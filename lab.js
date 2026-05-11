// Hill House Forensics — UI logic.
// Reads CSS custom properties set by the optional reveal-left.css /
// reveal-right.css files. If both are present (i.e. both branches merged),
// the "ASSEMBLE THE EVIDENCE" button is enabled.

(function () {
  const rootStyle = getComputedStyle(document.documentElement);
  const has = (name) => rootStyle.getPropertyValue(name).trim() === '1';

  const hasLeft  = has('--left-loaded');
  const hasRight = has('--right-loaded');

  const stage      = document.getElementById('stage');
  const revealBtn  = document.getElementById('revealBtn');
  const lockedMsg  = document.getElementById('lockedMsg');
  const scanHint   = document.getElementById('scanHint');

  // Update status panel
  function paintStatus(side, present) {
    const dot   = document.querySelector(`.dot[data-side="${side}"]`);
    const state = document.querySelector(`.state[data-side="${side}"]`);
    if (!dot || !state) return;
    if (present) {
      dot.style.background  = 'var(--ok)';
      dot.style.boxShadow   = '0 0 10px var(--ok)';
    }
  }
  paintStatus('left',  hasLeft);
  paintStatus('right', hasRight);

  // Enable assemble button only when both halves are present
  if (hasLeft && hasRight) {
    revealBtn.hidden = false;
  }

  // Assemble!
  revealBtn?.addEventListener('click', () => {
    stage.classList.add('assembled');
    revealBtn.disabled = true;
    revealBtn.style.opacity = '0.4';
    revealBtn.style.cursor = 'default';
    revealBtn.textContent = '✅ EVIDENCE ASSEMBLED';
    // After the slide animation finishes, reveal the scan instruction
    setTimeout(() => { scanHint.hidden = false; }, 1200);
  });
})();
