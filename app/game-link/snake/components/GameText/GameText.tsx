import styled, { css } from 'styled-components';

import { u } from '../../theme';

const outlined = css`
  paint-order: stroke fill;
  -webkit-text-stroke: ${u(5)} rgb(0 0 0 / 0.75);
  text-shadow: ${u(-3)} ${u(4)} ${u(3)} rgb(0 0 0 / 0.5);
`;

export const Title = styled.h1`
  ${outlined}
  font-size: ${u(80)};
  line-height: 1.15;
  text-wrap: balance;
`;

export const Text = styled.p`
  ${outlined}
`;

export const Note = styled.p`
  width: 100%;
  padding: ${u(28)} ${u(30)};
  border: ${u(3)} solid rgb(255 255 255 / 0.45);
  border-radius: ${u(24)};
  background: rgb(0 0 0 / 0.55);
  font-size: ${u(40)};
  text-shadow: ${u(-3)} ${u(4)} ${u(3)} rgb(0 0 0 / 0.5);
`;
