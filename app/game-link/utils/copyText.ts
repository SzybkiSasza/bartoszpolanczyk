/** Copies text from a click that also opens a new tab. */
export const copyText = (text: string) => {
  // The older method runs first because it finishes before the new tab takes the focus.
  const area = document.createElement('textarea');
  area.value = text;
  area.readOnly = true; // Keeps the keyboard of phones closed.
  area.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
  document.body.appendChild(area);
  area.select();
  let isCopied = false;
  try {
    isCopied = document.execCommand('copy');
  } catch {
    // Falls through to the newer method.
  }
  area.remove();
  if (!isCopied) {
    navigator.clipboard?.writeText(text).catch(() => {});
  }
};
