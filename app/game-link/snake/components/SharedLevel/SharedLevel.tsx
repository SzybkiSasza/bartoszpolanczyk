'use client';

import React, { useEffect, useState } from 'react';

import { getPlatform, Platform } from '../../../utils/platform';
import { getStoreUrl, readIsPlaying, readLevel } from '../../links';
import { AndroidActions } from '../AndroidActions/AndroidActions';
import { AppleActions } from '../AppleActions/AppleActions';
import { BrowserGame } from '../BrowserGame/BrowserGame';
import { ComputerActions } from '../ComputerActions/ComputerActions';
import { GameButton } from '../GameButton/GameButton';
import { GameScreen } from '../GameScreen/GameScreen';
import { Title } from '../GameText/GameText';

const GAME_NAME = 'Snake Creator';

type Visit = { isPlaying: boolean; level: string | null; platform: Platform };

export const SharedLevel: React.FC = () => {
  // Unknown while the page is exported: only the browser knows the device and the level.
  const [visit, setVisit] = useState<Visit | null>(null);

  useEffect(() => {
    const readVisit = () =>
      setVisit({
        isPlaying: readIsPlaying(),
        level: readLevel(),
        platform: getPlatform(),
      });
    readVisit();
    // Opening another level in the same tab only changes the part after "#".
    window.addEventListener('hashchange', readVisit);
    return () => window.removeEventListener('hashchange', readVisit);
  }, []);

  if (!visit) {
    return (
      <GameScreen isLoading>
        <noscript>
          <Title>{GAME_NAME}</Title>
          <br />
          <GameButton href={getStoreUrl(null)}>Get the game!</GameButton>
        </noscript>
      </GameScreen>
    );
  }

  const { isPlaying, level, platform } = visit;
  // Only where there is no app to install.
  if (isPlaying && platform === 'ios') {
    return <BrowserGame level={level} />;
  }

  return (
    <GameScreen isLoading={false}>
      <Title>{level ? 'A friend sent you a level!' : GAME_NAME}</Title>
      {platform === 'android' && <AndroidActions key={level} level={level} />}
      {platform === 'computer' && <ComputerActions key={level} level={level} />}
      {platform === 'ios' && <AppleActions key={level} level={level} />}
    </GameScreen>
  );
};
