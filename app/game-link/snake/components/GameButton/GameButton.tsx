import React from 'react';
import styled from 'styled-components';

import { ASSETS, u } from '../../theme';

type Color = 'green' | 'blue';

const StyledLink = styled.a<{ $color: Color }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${u(620)};
  min-height: ${u(150)};
  border: ${u(49)} solid transparent;
  border-image: url('${ASSETS}/button-${(props) => props.$color}.png') 100 fill /
    ${u(49)};
  color: #fff;
  font-size: ${u(50)};
  font-variant-caps: small-caps;
  letter-spacing: 0.05em;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  &:hover {
    filter: brightness(0.96);
  }
  &:active {
    filter: brightness(0.78);
  }
  &:focus-visible {
    outline: ${u(8)} solid #ffc200;
    border-radius: ${u(50)};
  }
`;

const Label = styled.span`
  margin: ${u(-20)};
  paint-order: stroke fill;
  -webkit-text-stroke: ${u(3)} rgb(0 0 0 / 0.35);
  text-shadow: ${u(-3)} ${u(4)} ${u(3)} rgb(0 0 0 / 0.5);
`;

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { color?: Color };

export const GameButton: React.FC<Props> = ({
  children,
  color = 'green',
  ...linkProps
}) => (
  <StyledLink $color={color} {...linkProps}>
    <Label>{children}</Label>
  </StyledLink>
);
