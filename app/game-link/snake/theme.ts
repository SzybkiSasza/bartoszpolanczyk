import localFont from 'next/font/local';

export const ASSETS = '/game-link/snake-assets';

// The font of the game's menus (Apache License 2.0).
export const roboto = localFont({
  src: '../../../public/game-link/snake-assets/roboto-bold.woff2',
  weight: '700',
});

/** Everything that is visible at first. Loaded early, and shown together. */
export const FIRST_PICTURES = [
  'sky',
  'logo',
  'bricks',
  'button-green',
  'button-blue',
  'cloud-1',
  'cloud-2',
  'cloud-3',
].map((name) => `${ASSETS}/${name}.png`);

/** A length in units of the game's 1080 x 1920 screen. GameScreen defines how big one unit is. */
export const u = (units: number) => `calc(${units} * var(--u))`;
