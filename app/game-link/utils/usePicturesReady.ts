import { useEffect, useState } from 'react';

const MAX_WAIT = 3000;

/** True once the pictures and fonts can be shown without popping in one by one. */
export const usePicturesReady = (urls: string[]) => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const showPage = () => setIsReady(true);
    const pictures = urls.map((url) => {
      const picture = new Image();
      picture.src = url;
      return picture.decode();
    });
    // A missing picture or a very slow connection must not keep the page hidden.
    const timeoutId = setTimeout(showPage, MAX_WAIT);
    Promise.allSettled([...pictures, document.fonts.ready]).then(showPage);
    return () => clearTimeout(timeoutId);
  }, [urls]);

  return isReady;
};
