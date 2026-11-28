import episodesData from '../data/episodes.json';
import positionsData from '../data/positions.json';
import enData from '../data/episodes.en.json';
import { escapeHtml } from './text';
import { bi, UI } from './i18n';

export interface Episode {
  n: number;
  axis: number;
  q: string;
  wrong: string;
  reaction: string;
  thought: string;
  takeaway: string[];
}

export interface Axis {
  id: number;
  name: string;
  color: string;
  count: number;
}

export const SERIES = episodesData.series as { title: string; tagline: string };
export const AXES = episodesData.axes as Axis[];
export const AXES_BY_ID: Record<number, Axis> = Object.fromEntries(
  AXES.map((a) => [a.id, a]),
);
export const EPS = (episodesData.episodes as Episode[]).slice().sort((a, b) => a.n - b.n);

// Episode number ("1") -> positions the question was asked in.
export const POSITIONS_BY_EP = positionsData as Record<string, string[]>;

export const POS_ORDER = [
  'Information security Engineer',
  'Offensive Security Engineer',
  'Junior Penetration Tester',
  'Offensive Security Internship',
  'Red Teaming Internship',
];

export interface EpisodeEn {
  q: string;
  wrong: string;
  reaction: string;
  thought: string;
  takeaway: string[];
}
export const EN_EPISODES = enData.episodes as Record<string, EpisodeEn>;
export const SERIES_EN = enData.series as { tagline: string };

// Number shown to readers: HR episodes restart from 1 (internal n and URLs unchanged).
const HR_AXIS = 14;
const HR_OFFSET = Math.min(...(episodesData.episodes as Episode[]).filter((e) => e.axis === HR_AXIS).map((e) => e.n)) - 1;
export const dispNum = (e: Episode): number => (e.axis === HR_AXIS ? e.n - HR_OFFSET : e.n);

export const posSlug = (i: number) => `pos-${i + 1}.html`;

export const AXIS_EN: Record<number, string> = {
  1: 'Security Fundamentals',
  2: 'Networks & Protocols',
  3: 'Cryptography',
  4: 'Web Security',
  5: 'Injection',
  6: 'Authentication & Sessions',
  7: 'Access Control',
  8: 'API Security',
  9: 'Recon & Tools',
  10: 'Methodology & Reporting',
  11: 'Mobile Security',
  12: 'Linux & Systems',
  13: 'Practical Scenarios',
  14: 'HR Questions',
};

export const epHref = (e: Episode) => `ep/${String(e.n).padStart(2, '0')}.html`;

const nn = (n: number) => String(n).padStart(2, '0');

// Episodes per position, in series order.
export const EPISODES_BY_POS: Record<string, Episode[]> = Object.fromEntries(
  POS_ORDER.map((p, i) => [
    String(i + 1),
    EPS.filter((e) => (POSITIONS_BY_EP[String(e.n)] ?? []).includes(p)),
  ]),
);

export interface NavCtx {
  prev: string | null;
  next: string | null;
  back: string;
  backLabel: string;
}

// Episodes per topic, in series order.
export const EPISODES_BY_AXIS: Record<string, Episode[]> = Object.fromEntries(
  AXES.map((a) => [String(a.id), EPS.filter((e) => e.axis === a.id)]),
);

function ctxFor(
  e: Episode,
  lists: Record<string, Episode[]>,
  param: 'pos' | 'axis',
  backHref: (key: string) => string,
  backLabel: string,
): Record<string, NavCtx> {
  const out: Record<string, NavCtx> = {};
  for (const [key, list] of Object.entries(lists)) {
    const idx = list.findIndex((x) => x.n === e.n);
    if (idx === -1) continue;
    out[key] = {
      prev: idx > 0 ? `${nn(list[idx - 1].n)}.html?${param}=${key}` : null,
      next: idx < list.length - 1 ? `${nn(list[idx + 1].n)}.html?${param}=${key}` : null,
      back: backHref(key),
      backLabel,
    };
  }
  return out;
}

// For an episode: per-position and per-topic prev/next links (carrying the
// ?pos= / ?axis= param so the context persists), plus the list page to
// return to at the ends.
export function navCtx(e: Episode): { pos: Record<string, NavCtx>; axis: Record<string, NavCtx> } {
  return {
    pos: ctxFor(e, EPISODES_BY_POS, 'pos', (k) => `../pos-${k}.html`, bi('رجوع للوظيفة', 'Back to position')),
    axis: ctxFor(e, EPISODES_BY_AXIS, 'axis', (k) => `../axis-${k}.html`, bi('رجوع للـ Topic', 'Back to topic')),
  };
}

// Tiny "asked in: <positions>" line shown under each question.
export function posLine(e: Episode): string {
  const posses = POSITIONS_BY_EP[String(e.n)] ?? [];
  if (posses.length === 0) return '';
  const spans = posses
    .map((p) => `<span class="lt" dir="ltr">${escapeHtml(p)}</span>`)
    .join(' · ');
  return `<p class="qpos">${bi(UI.askedFor.ar, UI.askedFor.en)} ${spans}</p>`;
}
