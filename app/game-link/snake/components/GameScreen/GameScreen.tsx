import React from 'react';
import styled, { createGlobalStyle, keyframes } from 'styled-components';

import { usePicturesReady } from '../../../utils/usePicturesReady';
import { ASSETS, FIRST_PICTURES, roboto, u } from '../../theme';
import { Text } from '../GameText/GameText';
import { Sky } from '../Sky/Sky';

// Shows when a phone scrolls past the end of the page.
const PageBackground = createGlobalStyle`
  html {
    background: #1e96ff;
  }
`;

const Screen = styled.div`
  /* One unit of the game's screen. The lower limit keeps text readable on small screens. */
  --u: max(min(100vw / 1080, 100vh / 1920), 0.345px);
  color: #fff;
  font-size: ${u(45)};
  font-weight: 700;
  line-height: 1.35;
  text-align: center;
`;

const Content = styled.main<{ $isVisible: boolean }>`
  visibility: ${(props) => (props.$isVisible ? 'visible' : 'hidden')};
  opacity: ${(props) => (props.$isVisible ? 1 : 0)};
  transition: opacity 0.4s;
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${u(90)};
  padding: ${u(90)} 0;
`;

const Logo = styled.img`
  width: min(${u(972)}, 94vw);
  height: auto;
  image-rendering: pixelated;
`;

const Board = styled.div`
  position: relative;
  width: ${u(800)};
  min-height: ${u(1000)};
  display: flex;
  padding: ${u(90)} ${u(70)};
`;

/* Corner, edge and middle tiles of the brick board, repeated to fit the height. */
const Bricks = styled.div`
  position: absolute;
  inset: 0;
  border: ${u(200)} solid transparent;
  border-image: url('${ASSETS}/bricks.png') 64 fill / ${u(200)} round;
  image-rendering: pixelated;
`;

const BoardContent = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${u(50)};
`;

const pulse = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

/* Starts after a moment, so that it doesn't flash when everything loads quickly. */
const Loading = styled(Text)`
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  opacity: 0;
  animation: ${pulse} 0.7s 0.4s ease-in-out infinite alternate;
`;

/* The game's scanlines and darker corners, softer on purpose: do not match the game here. */
const CrtOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: radial-gradient(
      ellipse farthest-corner,
      transparent 45%,
      rgb(0 0 20 / 0.07) 70%,
      rgb(0 0 20 / 0.26)
    ),
    repeating-linear-gradient(
      rgb(0 0 0 / 0.085) 0,
      rgb(0 0 0 / 0.085) ${u(0.45)},
      transparent ${u(2.36)},
      transparent ${u(6.73)},
      rgb(0 0 0 / 0.085) ${u(8.64)},
      rgb(0 0 0 / 0.085) ${u(9.09)}
    );
`;

type Props = { children: React.ReactNode; isLoading: boolean };

/**
 * Looks like the main menu of the game. The children go on the brick board. Everything fades in
 * together, once isLoading is false and the pictures are there.
 */
export const GameScreen: React.FC<Props> = ({ children, isLoading }) => {
  const arePicturesReady = usePicturesReady(FIRST_PICTURES);
  const isVisible = !isLoading && arePicturesReady;

  return (
    <Screen className={roboto.className}>
      <PageBackground />
      <Sky hasClouds={isVisible} />
      {!isVisible && <Loading data-loading>Loading...</Loading>}
      <noscript>
        <style>
          {
            'main { visibility: visible !important; opacity: 1 !important; } [data-loading] { display: none !important; }'
          }
        </style>
      </noscript>
      <Content $isVisible={isVisible}>
        <Logo src={`${ASSETS}/logo.png`} width={864} height={288} alt="Snake" />
        <Board>
          <Bricks aria-hidden />
          <BoardContent>{children}</BoardContent>
        </Board>
      </Content>
      <CrtOverlay aria-hidden />
    </Screen>
  );
};
