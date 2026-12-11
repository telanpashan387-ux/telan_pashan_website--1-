document.addEventListener('DOMContentLoaded', () => {
  console.log('Telan Pashan portfolio loaded.');
  const toggleButton = document.getElementById('toggleBtn');
  const extraDetails = document.getElementById('extraDetails');
  if (toggleButton && extraDetails) {
    toggleButton.addEventListener('click', () => {
      const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';
      toggleButton.setAttribute('aria-expanded', String(!isExpanded));
      extraDetails.hidden = isExpanded;
      toggleButton.innerHTML = isExpanded ? 'Show additional note <span>＋</span>' : 'Hide additional note <span>−</span>';
    });
  }
  document.querySelectorAll('.panel').forEach(panel => {
    panel.addEventListener('pointerenter', () => panel.classList.add('is-hovered'));
    panel.addEventListener('pointerleave', () => panel.classList.remove('is-hovered'));
  });
});
