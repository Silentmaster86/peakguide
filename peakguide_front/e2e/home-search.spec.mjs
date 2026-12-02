import { test, expect } from '@playwright/test';
const L = ['pl', 'en', 'ua', 'zh'];
const country = { id: 1, code: 'PL', slug: 'poland', active: true, countries_i18n: L.map((lang) => ({ lang, name: 'Polska' })), regions: [] };
const range = { id: 1, slug: 'tatry', mountain_ranges_i18n: L.map((lang) => ({ lang, name: 'Tatry' })), countries: country };
const peaks = [['rysy', 'Rysy', 2499], ['sniezka', 'Śnieżka', 1603]].map(([slug, name, elevation_m], i) => ({ id: i + 1, slug, elevation_m, active: true, is_korona: true, latitude: null, longitude: null, peaks_i18n: L.map((lang) => ({ lang, name, description: 'Fixture' })), mountain_ranges: range }));

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('peakguide_lang', 'pl'));
  await page.route('https://test.supabase.co/**', async (route) => {
    const url = new URL(route.request().url());
    const table = url.pathname.split('/').at(-1);
    let data = ({ peaks, countries: [country], mountain_ranges: [{ ...range, peaks }] })[table] ?? [];
    const slug = url.searchParams.get('slug');
    if (slug) data = data.find((row) => row.slug === slug.slice(3)) || null;
    await route.fulfill({ json: data });
  });
});

test('hero search suggests catalogue peaks and opens one with the keyboard', async ({ page }) => {
  await page.goto('/');
  const input = page.getByRole('combobox', { name: 'Szukaj szczytu, pasma lub trasy' });
  await input.fill('snie');
  await expect(page.getByRole('option', { name: /Śnieżka/ })).toBeVisible();
  await input.press('ArrowDown');
  await input.press('Enter');
  await expect(page).toHaveURL('/peaks/sniezka');
});

test('hero search submits free text to the peaks list', async ({ page }) => {
  await page.goto('/');
  const input = page.getByRole('combobox', { name: 'Szukaj szczytu, pasma lub trasy' });
  await input.fill('xyz');
  await expect(page.getByRole('status').filter({ hasText: 'Brak podpowiedzi' })).toHaveCount(1);
  await input.press('Enter');
  await expect(page).toHaveURL('/peaks?q=xyz');
});
