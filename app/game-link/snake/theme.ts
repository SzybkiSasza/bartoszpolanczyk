import localFont from 'next/font/local';

export const ASSETS = '/game-link/snake-assets';

// The font of the game's menus (Apache License 2.0).
export const roboto = localFont({
  src: '../../../public/game-link/snake-assets/roboto-bold.woff2',
  weight: '700',
});

/** A length in units of the game's 1080 x 1920 screen. GameScreen defines how big one unit is. */
export const u = (units: number) => `calc(${units} * var(--u))`;
