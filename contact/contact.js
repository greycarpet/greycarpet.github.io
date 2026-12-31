(() => {
  const profile = document.getElementById('profile');
  const button = document.getElementById('copy-profile');
  const status = document.getElementById('copy-status');
  const fallback = document.getElementById('manual-copy');
  const input = fallback.querySelector('input');
  button.hidden = false;
  button.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(profile.href);
      fallback.hidden = true;
      status.textContent = 'LinkedIn profile link copied.';
    } catch {
      // Some browsers disable clipboard access in file previews or restricted tabs.
      input.value = profile.href;
      fallback.hidden = false;
      input.focus();
      input.select();
    }
  });
})();
