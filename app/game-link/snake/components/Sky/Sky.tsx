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
  /* The gradient has nearly the same colors, for the moment before the picture is there. */
  background:
    url('${ASSETS}/sky.png') center / 100% 100%,
    linear-gradient(#3739ff, #1a74ff 50%, #089bff);
`;

const Clouds = styled.div<{ $isVisible: boolean }>`
  position: absolute;
  inset: 0;
  opacity: ${(props) => (props.$isVisible ? 1 : 0)};
  /* After the menu, or they would shine through it while it fades in. */
  transition: opacity 0.6s 0.4s;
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

export const Sky: React.FC<{ hasClouds: boolean }> = ({ hasClouds }) => {
  const clouds = useRef<HTMLDivElement>(null);
  useEffect(
    () => startClouds(Array.from(clouds.current.children) as HTMLElement[]),
    [],
  );

  return (
    <Background aria-hidden>
      <Clouds ref={clouds} $isVisible={hasClouds}>
        {game.clouds.map(({ height, name, width }) => (
          <Cloud key={name} $width={width} $height={height} data-cloud={name} />
        ))}
      </Clouds>
    </Background>
  );
};
