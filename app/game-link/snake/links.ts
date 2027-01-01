import game from './game.json';

const PLAY_STORE = `https://play.google.com/store/apps/details?id=${game.package}`;

export const ITCH_URL = 'https://stingraygamedev.itch.io/snake-creator';

/** The level from the address. It stays after the "#", so it is never sent to a server. */
export const readLevel = (): string | null => {
  // Only Base64URL characters are accepted, so the value is safe inside other links.
  const match = new RegExp(
    `(?:^#|&)${game.link.webParameter}([A-Za-z0-9_-]{20,6000})(?:&|$)`,
  ).exec(window.location.hash);
  return match ? match[1] : null;
};

/** With a level, the game opens it after the installation. */
export const getStoreUrl = (level: string | null) => {
  const referrer =
    'utm_source=share&utm_medium=level_link' +
    (level ? `&${game.link.webParameter}${level}` : '');
  return `${PLAY_STORE}&referrer=${encodeURIComponent(referrer)}`;
};

/** The older link format, because every released version of the game understands it. */
export const getAppUrl = (level: string) =>
  `${game.link.appAddress}?${game.link.appParameter}${level}`;

/**
 * Opens the game, or the Play Store if the game isn't installed. Browsers only allow this after a
 * tap.
 */
export const getOpenUrl = (level: string) => {
  const [scheme, rest] = getAppUrl(level).split('://');
  const fallback = encodeURIComponent(getStoreUrl(level));
  return `intent://${rest}#Intent;scheme=${scheme};package=${game.package};S.browser_fallback_url=${fallback};end`;
};
