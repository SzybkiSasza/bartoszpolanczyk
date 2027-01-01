'use client';

import React, { useEffect, useState } from 'react';

import { getPlatform, Platform } from '../../../utils/platform';
import { getStoreUrl, readLevel } from '../../links';
import { AndroidActions } from '../AndroidActions/AndroidActions';
import { ComputerActions } from '../ComputerActions/ComputerActions';
import { GameButton } from '../GameButton/GameButton';
import { GameScreen } from '../GameScreen/GameScreen';
import { Note, Title } from '../GameText/GameText';

const GAME_NAME = 'Snake Creator';
const LEVEL_TITLE = 'A friend sent you a level!';

type Visit = { level: string | null; platform: Platform };

export const SharedLevel: React.FC = () => {
  // Unknown while the page is exported: only the browser knows the device and the level. Until
  // then, show the title that nearly every visitor will keep.
  const [visit, setVisit] = useState<Visit | null>(null);

  useEffect(() => {
    const readVisit = () =>
      setVisit({ level: readLevel(), platform: getPlatform() });
    readVisit();
    // Opening another level in the same tab only changes the part after "#".
    window.addEventListener('hashchange', readVisit);
    return () => window.removeEventListener('hashchange', readVisit);
  }, []);

  if (!visit) {
    return (
      <GameScreen>
        <Title>{LEVEL_TITLE}</Title>
        <noscript>
          <GameButton href={getStoreUrl(null)}>Get the game!</GameButton>
        </noscript>
      </GameScreen>
    );
  }

  const { level, platform } = visit;
  return (
    <GameScreen>
      <Title>{level ? LEVEL_TITLE : GAME_NAME}</Title>
      {platform === 'android' && <AndroidActions key={level} level={level} />}
      {platform === 'computer' && <ComputerActions key={level} level={level} />}
      {platform === 'ios' && (
        <Note>
          {GAME_NAME} isn&apos;t available on iPhone or iPad yet. Open this link
          on an Android phone or a computer.
        </Note>
      )}
    </GameScreen>
  );
};
