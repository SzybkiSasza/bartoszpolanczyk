import React from 'react';

import { copyText } from '../../../utils/copyText';
import { getAppUrl, getPlayHash } from '../../links';
import { GameButton } from '../GameButton/GameButton';
import { Note, Text } from '../GameText/GameText';

export const AppleActions: React.FC<{ level: string | null }> = ({ level }) => {
  const copyLevel = () => {
    if (level) {
      copyText(getAppUrl(level));
    }
  };

  return (
    <>
      <Text>
        There&apos;s no iPhone or iPad app yet, but you can play right here.
      </Text>
      <GameButton href={getPlayHash(level)} onClick={copyLevel}>
        Play in browser
      </GameButton>
      {level && (
        <Note>
          The button also copies the level. In the game, open CREATE, press the
          import button and paste it.
        </Note>
      )}
    </>
  );
};
