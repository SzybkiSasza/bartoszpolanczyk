export type Platform = 'android' | 'ios' | 'computer';

export const getPlatform = (): Platform => {
  const { maxTouchPoints, userAgent } = navigator;
  if (/Android/i.test(userAgent)) {
    return 'android';
  }
  // iPads report themselves as Macs, but Macs have no touch screen.
  const isIPad = /Macintosh/.test(userAgent) && maxTouchPoints > 1;
  return isIPad || /iPhone|iPad|iPod/i.test(userAgent) ? 'ios' : 'computer';
};
