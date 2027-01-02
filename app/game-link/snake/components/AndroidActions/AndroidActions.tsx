import React from 'react';

import { usePlayStoreRedirect } from '../../../utils/usePlayStoreRedirect';
import { getOpenUrl, getStoreUrl } from '../../links';
import { GameButton } from '../GameButton/GameButton';
import { Note, Text } from '../GameText/GameText';

// Android visitors must never be told about the browser version or the APK.
export const AndroidActions: React.FC<{ level: string | null }> = ({
  level,
}) => {
  const storeUrl = getStoreUrl(level);
  const { cancel, isRedirecting } = usePlayStoreRedirect(storeUrl);
  const idleText = level
    ? 'Play it on your phone for free.'
    : 'Get the game for free on Google Play.';

  return (
    <>
      <Text role="status">
        {isRedirecting ? 'Taking you to the Play Store...' : idleText}
      </Text>
      <GameButton href={storeUrl}>Get the game!</GameButton>
      {level && (
        <>
          <GameButton color="blue" href={getOpenUrl(level)} onClick={cancel}>
            I have the game
          </GameButton>
          <Note>
            After installing, the game opens on this level. If it doesn&apos;t,
            open the same link again.
          </Note>
        </>
      )}
    </>
  );
};
