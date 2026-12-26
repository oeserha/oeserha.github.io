const address = document.getElementById('address');
const copyButton = document.querySelector('.email button');
const message = document.querySelector('.email [role="status"]');
let reset;
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  clearTimeout(reset);
  try {
    await navigator.clipboard.writeText(address.textContent);
    message.textContent = 'Email address copied.';
    copyButton.textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    message.textContent = 'Use your device’s Copy command.';
  }
  reset = setTimeout(() => {
    message.textContent = '';
    copyButton.textContent = 'Copy email';
  }, 5000);
});
