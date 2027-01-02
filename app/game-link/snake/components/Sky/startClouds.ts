import game from '../../game.json';
import { ASSETS } from '../../theme';

// Moves the clouds like SkyManager.cs in the game. The settings in game.json come from its scene.

type WindState = 'starting' | 'blowing' | 'gust' | 'stopping' | 'stopped';

const { wind } = game;
// The game moves clouds 50 times a second, and its camera shows 18 world units.
const UNITS_PER_SECOND = 50 * (1920 / 18);
// Above this speed a cloud shows its stretched pictures.
const STRETCH_SPEED = 0.1 / wind.windVelocityMultiplier;
const STRETCH_FRAMES = [0, 1, 2, 3, 4, 2, 3, 4];
const STRETCH_FRAMES_PER_SECOND = 20;

const random = (min: number, max: number) =>
  // Only moves clouds, so it does not have to be unpredictable.
  // nosemgrep
  min + Math.random() * (max - min);
const isLikely = (probability: number) => random(0, 1) < probability;
const getSeconds = () => performance.now() / 1000;
const ease = (ratio: number) =>
  Math.sin((Math.min(Math.max(ratio, 0), 1) * Math.PI) / 2);

/** Animates one element per cloud in game.json. Returns a function that stops it. */
export const startClouds = (elements: HTMLElement[]) => {
  const clouds = game.clouds.map((cloud, index) => ({
    ...cloud,
    element: elements[index],
    phase: random(0, 2),
    picture: '',
  }));

  let unit: number;
  let width: number;
  let height: number;
  const measure = () => {
    unit = elements[0].offsetWidth / clouds[0].width;
    width = window.innerWidth / unit;
    height = window.innerHeight / unit;
  };
  measure();

  let state: WindState;
  let stateStart: number;
  let center = 0;
  let gustSeconds = 0;
  let strength = 0;
  let lastCheck = getSeconds();
  let direction = isLikely(0.5) ? 1 : -1;

  const changeState = (next: WindState, now: number) => {
    state = next;
    stateStart = now;
    if (next === 'starting') {
      center = random(-height / 2, height / 2);
    } else if (next === 'gust') {
      gustSeconds = random(wind.minGustTime, wind.maxGustTime);
    }
  };

  const updateWind = (now: number) => {
    const elapsed = now - stateStart;
    const isCheckDue = now - lastCheck >= wind.probabilityCheckIntervalSeconds;
    if (isCheckDue) {
      lastCheck = now;
    }
    switch (state) {
      case 'starting':
        strength = ease(elapsed / wind.windAdjustmentSeconds);
        if (elapsed > wind.windAdjustmentSeconds) {
          changeState('blowing', now);
        }
        break;
      case 'stopping':
        strength = ease(1 - elapsed / wind.windAdjustmentSeconds);
        if (elapsed > wind.windAdjustmentSeconds) {
          changeState('stopped', now);
        }
        break;
      case 'gust':
        if (elapsed > gustSeconds) {
          changeState('blowing', now);
        }
        break;
      case 'stopped':
        strength = 0;
        if (isCheckDue && isLikely(wind.startWindProbability)) {
          direction = isLikely(0.5) ? 1 : -1;
          changeState('starting', now);
        }
        break;
      case 'blowing':
        if (isCheckDue && isLikely(wind.gustProbability)) {
          changeState('gust', now);
        } else if (isCheckDue && isLikely(wind.stopWindProbability)) {
          changeState('stopping', now);
        }
        break;
    }
  };

  const getWindSpeed = (now: number) => {
    if (state !== 'gust') {
      return strength * wind.standardWindVelocity;
    }
    const elapsed = now - stateStart;
    const slope = 0.3 * gustSeconds;
    const gust = ease(Math.min(elapsed, gustSeconds - elapsed) / slope);
    return strength * (wind.standardWindVelocity + wind.gustVelocity * gust);
  };

  type Cloud = (typeof clouds)[number];

  const draw = (cloud: Cloud, speed: number, now: number) => {
    const { element, name, phase, squeeze, x, y } = cloud;
    const isStretched = speed > STRETCH_SPEED;
    const side = direction > 0 ? 'right' : 'left';
    const picture = isStretched ? `${name}-${side}` : name;
    if (cloud.picture !== picture) {
      cloud.picture = picture;
      element.style.backgroundImage = `url(${ASSETS}/${picture}.png)`;
    }

    const step = Math.floor(now * STRETCH_FRAMES_PER_SECOND);
    const frame = isStretched
      ? STRETCH_FRAMES[step % STRETCH_FRAMES.length]
      : 0;
    element.style.backgroundPositionX = `${-frame * cloud.width * unit}px`;

    // At rest a cloud gently breathes: a little lower and back, every two seconds.
    const breath = (1 - Math.cos((now + phase) * Math.PI)) / 2;
    const scale = isStretched ? 1 : 1 - squeeze * breath;
    element.style.transform = `translate(${x * unit}px, ${-y * unit}px) scaleY(${scale})`;
  };

  /** Returns how fast the wind moves this cloud: the strongest at the height of its center. */
  const move = (cloud: Cloud, now: number, seconds: number) => {
    const range = height / 2 + Math.abs(center);
    const speed =
      getWindSpeed(now) * ease(1 - Math.abs(cloud.y - center) / range);
    cloud.x += direction * speed * UNITS_PER_SECOND * seconds;
    if (direction * cloud.x - cloud.width / 2 - 20 > width / 2) {
      // Comes back from the other side, at another height.
      cloud.x = -direction * (width / 2 + cloud.width / 2 + 30);
      const range = Math.max(height - cloud.height, 0) / 2;
      cloud.y = random(-range, range);
    }
    return speed;
  };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const drawStill = () => {
      measure();
      clouds.forEach((cloud) => draw({ ...cloud, phase: 0 }, 0, 0));
    };
    drawStill();
    window.addEventListener('resize', drawStill);
    return () => window.removeEventListener('resize', drawStill);
  }

  let previous = getSeconds();
  let frameId: number;
  const animate = () => {
    const now = getSeconds();
    // No jump after the tab was in the background.
    const seconds = Math.min(now - previous, 0.1);
    previous = now;
    updateWind(now);
    clouds.forEach((cloud) => draw(cloud, move(cloud, now, seconds), now));
    frameId = requestAnimationFrame(animate);
  };
  window.addEventListener('resize', measure);
  changeState('starting', previous);
  animate();
  return () => {
    window.removeEventListener('resize', measure);
    cancelAnimationFrame(frameId);
  };
};
