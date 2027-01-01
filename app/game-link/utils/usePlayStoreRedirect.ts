import { useCallback, useEffect, useRef, useState } from 'react';

// Long enough to see where the link leads. Counted from the moment the page was opened, so a slow
// connection doesn't add to it.
const REDIRECT_DELAY = 800;
const REDIRECTED_KEY = 'game-link-redirected';

/**
 * Goes to the store by itself, but only once per link, so that the Back button keeps working.
 * The caller should be remounted when the link changes.
 */
export const usePlayStoreRedirect = (storeUrl: string) => {
  const [isRedirecting, setIsRedirecting] = useState(false);
  const timeoutId = useRef<ReturnType<typeof setTimeout>>();

  const cancel = useCallback(() => {
    clearTimeout(timeoutId.current);
    setIsRedirecting(false);
  }, []);

  useEffect(() => {
    const delay = Math.max(REDIRECT_DELAY - performance.now(), 0);
    try {
      if (sessionStorage.getItem(REDIRECTED_KEY) === storeUrl) {
        return;
      }
      setIsRedirecting(true);
      timeoutId.current = setTimeout(() => {
        sessionStorage.setItem(REDIRECTED_KEY, storeUrl);
        setIsRedirecting(false);
        window.location.href = storeUrl;
      }, delay);
    } catch {
      // Storage is blocked. The button still works.
    }
    return cancel;
  }, [cancel, storeUrl]);

  return { cancel, isRedirecting };
};
