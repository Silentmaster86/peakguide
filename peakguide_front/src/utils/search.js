export function normalizeSearchText(value = '') {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l');
}

export const PEAK_SEARCH_ALIASES = {
  'yr-wyddfa': ['snowdon'],
};
