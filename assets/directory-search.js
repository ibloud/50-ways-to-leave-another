/* Local filtering only: no network request, storage, or search service. */
(() => {
  const panel = document.querySelector('[data-directory-search]');
  const input = document.getElementById('directory-query');
  const grid = document.getElementById('directory-results');
  if (!panel || !input || !grid) return;
  const reset = panel.querySelector('[data-directory-reset]');
  const status = panel.querySelector('[data-directory-status]');
  const links = Array.from(grid.querySelectorAll('a'));
  const apply = () => {
    const words = input.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    links.forEach(link => {
      const text = link.textContent.toLocaleLowerCase();
      const match = words.every(word => text.includes(word));
      link.hidden = !match;
      if (match) count++;
    });
    status.textContent = count === 0
      ? 'No matching resources. Try another term or clear the search.'
      : count + (count === 1 ? ' resource' : ' resources') + ' shown.';
  };
  input.addEventListener('input', apply);
  reset.addEventListener('click', () => {
    input.value = '';
    apply();
    input.focus();
  });
  apply();
  panel.hidden = false;
})();
