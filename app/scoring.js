// The really-a-deal signal. Each deal carries a verdict set by hand when the price was checked, alongside the
// evidence that backs it. `verdictLabel` maps a verdict to the short text the cards and detail pages show, and
// `verdictRank` orders them from most to least compelling, so the list can sort the strongest cuts to the top.

export const VERDICTS = {
  strong: 'Strong price',
  good: 'Good deal',
  routine: 'Routine sale',
};

export function verdictLabel(v) {
  return VERDICTS[v] ?? 'Checked';
}

export function verdictRank(v) {
  return { strong: 0, good: 1, routine: 2 }[v] ?? 3;
}
