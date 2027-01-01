import React from 'react';
import styled, { createGlobalStyle } from 'styled-components';

import { ASSETS, roboto, u } from '../../theme';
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

const Content = styled.main`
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

/* The game's scanlines and darker corners, much softer on purpose: do not match the game here. */
const CrtOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: radial-gradient(
      ellipse 71% 71%,
      transparent 35%,
      rgb(0 0 0 / 0.04)
    ),
    repeating-linear-gradient(
      rgb(0 0 0 / 0.05) 0,
      rgb(0 0 0 / 0.05) ${u(0.45)},
      transparent ${u(2.36)},
      transparent ${u(6.73)},
      rgb(0 0 0 / 0.05) ${u(8.64)},
      rgb(0 0 0 / 0.05) ${u(9.09)}
    );
`;

/** Looks like the main menu of the game. The children go on the brick board. */
export const GameScreen: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Screen className={roboto.className}>
    <PageBackground />
    <Sky />
    <Content>
      <Logo src={`${ASSETS}/logo.png`} width={864} height={288} alt="Snake" />
      <Board>
        <Bricks aria-hidden />
        <BoardContent>{children}</BoardContent>
      </Board>
    </Content>
    <CrtOverlay aria-hidden />
  </Screen>
);
