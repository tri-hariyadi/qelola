const NUMBER_WORDS: Record<string, number> = {
  nol: 0,
  kosong: 0,
  satu: 1,
  se: 1,
  dua: 2,
  tiga: 3,
  empat: 4,
  lima: 5,
  enam: 6,
  tujuh: 7,
  delapan: 8,
  sembilan: 9,
};

const MULTIPLIERS: Record<string, number> = {
  ribu: 1_000,
  juta: 1_000_000,
  miliar: 1_000_000_000,
  milyar: 1_000_000_000,
  triliun: 1_000_000_000_000,
};

export function parseIdNumber(input: string): number | null {
  const normalized = input
    .toLowerCase()
    .replace(/\brupiah\b|\brupiah-nya\b|\brp\b/gi, '')
    .replace(/[.,](?=\d{3}\b)/g, '')
    .trim();

  if (!normalized) return null;

  if (/^\d+$/.test(normalized)) {
    return Number(normalized);
  }

  const tokens = normalized.split(/\s+/);

  let total = 0;
  let current = 0;
  let lastUnit = 0;

  for (const token of tokens) {
    if (/^\d+$/.test(token)) {
      current += Number(token);
      lastUnit = Number(token);
      continue;
    }

    if (token === 'ratus') {
      const unit = lastUnit || 1;
      current = current - lastUnit + unit * 100;
      lastUnit = unit * 100;
      continue;
    }

    if (token === 'puluh') {
      const unit = lastUnit || 1;
      current = current - lastUnit + unit * 10;
      lastUnit = unit * 10;
      continue;
    }

    if (token === 'belas') {
      const unit = lastUnit || 1;
      current = current - lastUnit + 10 + unit;
      lastUnit = 10 + unit;
      continue;
    }

    if (token in NUMBER_WORDS) {
      const value = NUMBER_WORDS[token];
      current += value;
      lastUnit = value;
      continue;
    }

    if (token in MULTIPLIERS) {
      const multiplier = MULTIPLIERS[token];
      total += (current || 1) * multiplier;
      current = 0;
      lastUnit = 0;
      continue;
    }

    if (['dan', 'rupiah', 'rp'].includes(token)) {
      continue;
    }

    return null;
  }

  return total + current;
}
