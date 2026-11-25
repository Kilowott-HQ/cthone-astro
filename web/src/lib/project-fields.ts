/**
 * Slot rules from the Figma annotation "Project template — field spec".
 * Never show an empty cell or a dash: missing values fall back to the next unused field.
 */
import type { Project, SpecItem, Stat } from './types';

type Key = keyof Pick<Project,
  'part' | 'assembly' | 'method' | 'stockRemoved' | 'tolerance' | 'microfinish' | 'material' |
  'hardness' | 'truePosition' | 'partLength' | 'equipment' | 'workingFrom'>;

const LABELS: Record<Key, string> = {
  part: 'Part', assembly: 'Assembly', method: 'Method', stockRemoved: 'Stock removed',
  tolerance: 'Tolerance', microfinish: 'Microfinish', material: 'Material', hardness: 'Hardness',
  truePosition: 'True position', partLength: 'Part length', equipment: 'Equipment', workingFrom: 'Working from',
};

const has = (p: Project, k: Key) => Boolean(p[k] && String(p[k]).trim());

/** Eyebrow: {nn} · {SECTOR} · {CLASS} — class only when the page names one. */
export function eyebrow(p: Project): string {
  return [String(p.order).padStart(2, '0'), p.sector, p.safetyClass].filter(Boolean).join(' · ');
}

/** Stat strip: Tolerance · Microfinish · Bores honed · then first of Stock removed → True position → Part length. */
export function statStrip(p: Project): Stat[] {
  const stats: Stat[] = [];
  if (has(p, 'tolerance')) stats.push({ value: p.tolerance!, label: 'Tolerance' });
  if (has(p, 'microfinish')) stats.push({ value: p.microfinish!, label: 'Microfinish' });
  if (p.bores.length) stats.push({ value: String(p.bores.length), label: p.bores.length === 1 ? 'Bore honed' : 'Bores honed' });
  const fourth = (['stockRemoved', 'truePosition', 'partLength'] as Key[]).find((k) => has(p, k));
  if (fourth) stats.push({ value: String(p[fourth]), label: LABELS[fourth] });
  // Still short? fill from the remaining strong figures so the strip stays balanced.
  for (const k of ['material', 'hardness', 'equipment'] as Key[]) {
    if (stats.length >= 4) break;
    if (has(p, k) && !stats.some((s) => s.label === LABELS[k])) stats.push({ value: String(p[k]), label: LABELS[k] });
  }
  return stats.slice(0, 4);
}

/**
 * Job sheet: 8 cells in 4 columns —
 * Part / Assembly · Method / Stock removed · Tolerance / Microfinish · Material / Bores honed.
 * A missing cell takes the next unused of: Hardness, True position, Part length, Equipment, Working from.
 */
export function jobSheet(p: Project): SpecItem[] {
  const primary: (Key | 'bores')[] = ['part', 'assembly', 'method', 'stockRemoved', 'tolerance', 'microfinish', 'material', 'bores'];
  const reserve: Key[] = ['hardness', 'truePosition', 'partLength', 'equipment', 'workingFrom'];
  const used = new Set<string>();
  const cells: SpecItem[] = [];

  const take = (k: Key | 'bores'): SpecItem | undefined => {
    if (k === 'bores') return p.bores.length ? { label: 'Bores honed', value: String(p.bores.length) } : undefined;
    return has(p, k) ? { label: LABELS[k], value: String(p[k]) } : undefined;
  };

  for (const k of primary) {
    let cell = take(k);
    if (cell) used.add(k);
    else {
      const r = reserve.find((rk) => !used.has(rk) && has(p, rk));
      if (r) { used.add(r); cell = take(r); }
    }
    if (cell) cells.push(cell);
  }
  // Don't repeat a reserve field that already filled a gap.
  return cells;
}

/** Bore schedule: one column per honed I.D., max 4. */
export function boreSchedule(p: Project) {
  return p.bores.slice(0, 4).map((b) => ({ label: `${b.label} · finished I.D.`, value: b.diameter }));
}
