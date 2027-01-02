import { Metadata, Viewport } from 'next';
import React from 'react';

import { SharedLevel } from './components/SharedLevel/SharedLevel';
import { ASSETS, FIRST_PICTURES } from './theme';

// Shared Snake Creator levels: /game-link/snake#level=<data>&v=1
// QR codes that people already shared point here. Never move, rename or redirect this address.
// The look and most of the data come from the game. See AGENTS.md before changing them.

export const metadata: Metadata = {
  description:
    'Someone shared a Snake Creator level with you. Can you beat it?',
  icons: { icon: `${ASSETS}/icon.png`, shortcut: `${ASSETS}/icon.png` },
  keywords: null,
  manifest: null,
  openGraph: {
    description: 'Open the link to play it.',
    images: `https://bartoszpolanczyk.com${ASSETS}/icon.png`,
    title: 'Can you beat this Snake Creator level?',
    type: 'website',
  },
  robots: { index: false },
  title: 'Snake Creator: a level for you',
};

export const viewport: Viewport = { themeColor: '#3c3cff' };

const SnakeLinkPage: React.FC = () => (
  <>
    {FIRST_PICTURES.map((url) => (
      <link key={url} rel="preload" as="image" href={url} />
    ))}
    <SharedLevel />
  </>
);

export default SnakeLinkPage;
