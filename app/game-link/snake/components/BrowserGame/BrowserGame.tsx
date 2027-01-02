import React, { useEffect } from 'react';
import styled from 'styled-components';

import { getAppUrl, ITCH_EMBED_URL } from '../../links';

// The game and this page say hello with these. Same as in PageMessages.jslib of the game.
const GAME_READY = 'snake-creator:ready';
const OPEN_LINK = 'snake-creator:open ';
const GAME_ORIGIN = /^https:\/\/[\w-]+\.itch\.zone$/;

const FullScreenFrame = styled.iframe`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  /* The sky of the game, until it has loaded. */
  background: #1e96ff;
`;

/** The browser version from itch.io, filling the whole page. Opens the level once it is ready. */
export const BrowserGame: React.FC<{ level: string | null }> = ({ level }) => {
  useEffect(() => {
    const sendLevel = ({ data, origin, source }: MessageEvent) => {
      if (level && data === GAME_READY && GAME_ORIGIN.test(origin)) {
        (source as Window).postMessage(OPEN_LINK + getAppUrl(level), origin);
      }
    };
    // sendLevel checks the origin with GAME_ORIGIN, which the rule does not recognise.
    // nosemgrep
    window.addEventListener('message', sendLevel);
    return () => window.removeEventListener('message', sendLevel);
  }, [level]);

  return (
    <FullScreenFrame
      src={ITCH_EMBED_URL}
      title="Snake Creator"
      allow="autoplay; fullscreen"
    />
  );
};
