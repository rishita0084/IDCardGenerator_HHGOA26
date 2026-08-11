import {
  MONO,
  fillRoundRect,
  fitFont,
  roundRect,
  trackedText,
} from './draw';
import { getTheme } from '../data/frameThemes';
import type { Orientation } from '../types';

type Ctx = CanvasRenderingContext2D;

export const BADGE_LANDSCAPE = { w: 1200, h: 675 };
export const BADGE_PORTRAIT = { w: 900, h: 1350 };

export type CardBounds = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export function badgeSize(orientation: Orientation) {
  return orientation === 'portrait'
    ? BADGE_PORTRAIT
    : BADGE_LANDSCAPE;
}

export function cardColors(themeId: string) {
  const theme = getTheme(themeId);

  return {
    paper: theme.id === 'beachday' ? '#F7EBCB' : '#F6E9C6',
    ink: theme.id === 'nightshift' ? '#EAF2FF' : '#0B3D28',
    softInk: theme.id === 'nightshift'
      ? 'rgba(234,242,255,0.45)'
      : 'rgba(11,61,40,0.24)',
    label: theme.pop,
    header: theme.sceneDeep,
    headerInk: theme.ink,
    headerMeta: theme.accent,
    footer: theme.pop,
    footerInk: theme.popInk,
    panel: theme.disc,
    panelInk: theme.ink,
    panelAccent: theme.accent,
    meterTrack: theme.id === 'nightshift'
      ? 'rgba(234,242,255,0.18)'
      : 'rgba(11,61,40,0.16)',
  };
}

export function fittedText(
  ctx: Ctx,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  maxSize: number,
  family: string,
  color: string,
  tracking = 0,
  align: 'left' | 'center' | 'right' = 'left',
  minSize = 11,
) {
  const size = fitFont(ctx, text, maxWidth, maxSize, family, tracking, minSize);
  ctx.font = `${size}px ${family}`;
  ctx.fillStyle = color;
  trackedText(ctx, text, x, y, tracking, align);
}

export function drawCardBase(
  ctx: Ctx,
  themeId: string,
  width: number,
  height: number,
  inset: number,
): CardBounds {
  const theme = getTheme(themeId);
  const colors = cardColors(themeId);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = theme.sky;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.strokeStyle = theme.orbGlow;
  ctx.lineWidth = 7;

  for (let x = -height; x < width + height; x += 28) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + height, height);
    ctx.stroke();
  }

  ctx.restore();

  const card: CardBounds = {
    x: inset,
    y: inset,
    w: width - inset * 2,
    h: height - inset * 2,
  };

  roundRect(ctx, card.x, card.y, card.w, card.h, 30);
  ctx.fillStyle = colors.paper;
  ctx.fill();

  return card;
}

export function drawCardOutline(
  ctx: Ctx,
  themeId: string,
  card: CardBounds,
) {
  const theme = getTheme(themeId);

  roundRect(ctx, card.x, card.y, card.w, card.h, 30);
  ctx.lineWidth = 4;
  ctx.strokeStyle = theme.ring;
  ctx.stroke();
}

export function drawGoaBorder(
  ctx: Ctx,
  themeId: string,
  x: number,
  y: number,
  width: number,
  height: number,
) {
  const theme = getTheme(themeId);
  const count = Math.max(8, Math.floor(width / 38));
  const step = width / count;

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();

  ctx.fillStyle = theme.sceneDeep;
  ctx.fillRect(x, y, width, height);

  ctx.fillStyle = theme.accent;
  ctx.fillRect(x, y, width, 3);
  ctx.fillRect(x, y + height - 3, width, 3);

  for (let index = 0; index < count; index += 1) {
    const cx = x + step * (index + 0.5);
    const cy = y + height / 2;

    for (let petal = 0; petal < 8; petal += 1) {
      const angle = (petal / 8) * Math.PI * 2;

      ctx.save();
      ctx.translate(
        cx + Math.cos(angle) * height * 0.18,
        cy + Math.sin(angle) * height * 0.18,
      );
      ctx.rotate(angle);

      ctx.beginPath();
      ctx.ellipse(0, 0, height * 0.16, height * 0.08, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#A6D96A';
      ctx.fill();

      ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, height * 0.08, 0, Math.PI * 2);
    ctx.fillStyle = theme.sceneDeep;
    ctx.fill();
  }

  ctx.restore();
}

export function drawBarcode(
  ctx: Ctx,
  x: number,
  y: number,
  width: number,
  height: number,
  color: string,
) {
  ctx.save();
  ctx.fillStyle = color;

  let cursor = x;
  let seed = 17;

  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  while (cursor < x + width - 2) {
    const barWidth = 2 + Math.round(random() * 5);

    if (random() > 0.32) {
      ctx.fillRect(cursor, y, barWidth, height);
    }

    cursor += barWidth + 2 + Math.round(random() * 3);
  }

  ctx.restore();
}

export function drawSunAccent(
  ctx: Ctx,
  cx: number,
  cy: number,
  radius: number,
  fill: string,
  rayColor: string,
) {
  ctx.save();

  ctx.beginPath();
  ctx.arc(cx, cy, radius, Math.PI, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();

  ctx.strokeStyle = rayColor;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';

  for (let index = 0; index <= 6; index += 1) {
    const angle = Math.PI + (index / 6) * Math.PI;

    ctx.beginPath();
    ctx.moveTo(
      cx + Math.cos(angle) * (radius + 20),
      cy + Math.sin(angle) * (radius + 20),
    );
    ctx.lineTo(
      cx + Math.cos(angle) * (radius + 56),
      cy + Math.sin(angle) * (radius + 56),
    );
    ctx.stroke();
  }

  ctx.restore();
}

export function drawMeter(
  ctx: Ctx,
  x: number,
  y: number,
  width: number,
  label: string,
  value: number,
  colors: ReturnType<typeof cardColors>,
  fill: string,
  labelSize = 17,
) {
  ctx.textBaseline = 'middle';
  ctx.font = `${labelSize}px ${MONO}`;
  ctx.fillStyle = colors.ink;
  trackedText(ctx, label, x, y, 3, 'left');

  const percent = `${Math.round(value)}%`;
  ctx.font = `${labelSize - 2}px ${MONO}`;
  ctx.fillStyle = colors.label;
  trackedText(ctx, percent, x + width, y, 1, 'right');

  const barY = y + labelSize * 0.95;
  const barWidth = width - 58;
  const barHeight = Math.max(9, labelSize * 0.62);

  fillRoundRect(ctx, x, barY, barWidth, barHeight, barHeight / 2, colors.meterTrack);
  fillRoundRect(
    ctx,
    x,
    barY,
    Math.max(barHeight, barWidth * Math.min(100, Math.max(0, value)) / 100),
    barHeight,
    barHeight / 2,
    fill,
  );
}

export function drawCheck(
  ctx: Ctx,
  x: number,
  y: number,
  size: number,
  label: string,
  checked: boolean,
  colors: ReturnType<typeof cardColors>,
) {
  ctx.save();
  ctx.textBaseline = 'middle';

  roundRect(ctx, x, y - size / 2, size, size, 3);
  ctx.lineWidth = 2;
  ctx.strokeStyle = colors.softInk;
  ctx.stroke();

  if (checked) {
    ctx.strokeStyle = colors.footer;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + size * 0.22, y);
    ctx.lineTo(x + size * 0.44, y + size * 0.24);
    ctx.lineTo(x + size * 0.8, y - size * 0.26);
    ctx.stroke();
  }

  ctx.font = `${size * 0.92}px ${MONO}`;
  ctx.fillStyle = colors.ink;
  trackedText(ctx, label, x + size + 14, y + 1, 0.5, 'left');

  ctx.restore();
}