import React, { useState } from 'react';

import { copyText } from '../../../utils/copyText';
import { getAppUrl, ITCH_URL } from '../../links';
import { GameButton } from '../GameButton/GameButton';
import { Note, Text } from '../GameText/GameText';

export const ComputerActions: React.FC<{ level: string | null }> = ({
  level,
}) => {
  const [isCopied, setIsCopied] = useState(false);
  const copyLevel = () => {
    if (level) {
      copyText(getAppUrl(level));
      setIsCopied(true);
    }
  };
  const linkProps = {
    onClick: copyLevel,
    rel: 'noopener',
    target: '_blank',
  };

  return (
    <>
      <Text>
        {level
          ? 'Both buttons copy the level, so you can paste it into the game.'
          : 'Play it on your computer for free.'}
      </Text>
      <GameButton href={ITCH_URL} {...linkProps}>
        Play in browser
      </GameButton>
      <GameButton color="blue" href={`${ITCH_URL}#download`} {...linkProps}>
        Get for Windows
      </GameButton>
      {isCopied && (
        <Note role="status">
          Level copied! In the game, open CREATE and press the import button. If
          it asks for the level, press Ctrl+V.
        </Note>
      )}
    </>
  );
};
