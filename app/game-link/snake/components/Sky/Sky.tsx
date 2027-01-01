import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

import game from '../../game.json';
import { ASSETS, u } from '../../theme';
import { startClouds } from './startClouds';

const Background = styled.div`
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  background: url('${ASSETS}/sky.png') center / 100% 100%;
`;

const Cloud = styled.div<{ $width: number; $height: number }>`
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${(props) => u(props.$width)};
  height: ${(props) => u(props.$height)};
  margin: ${(props) => `${u(-props.$height / 2)} 0 0 ${u(-props.$width / 2)}`};
  background-size: auto 100%;
  image-rendering: pixelated;
  will-change: transform;
`;

export const Sky: React.FC = () => {
  const background = useRef<HTMLDivElement>(null);
  useEffect(
    () => startClouds(Array.from(background.current.children) as HTMLElement[]),
    [],
  );

  return (
    <Background ref={background} aria-hidden>
      {game.clouds.map(({ height, name, width }) => (
        <Cloud key={name} $width={width} $height={height} data-cloud={name} />
      ))}
    </Background>
  );
};
