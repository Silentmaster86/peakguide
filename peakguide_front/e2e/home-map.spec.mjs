import { test, expect } from '@playwright/test';

const langs = ['pl', 'en', 'ua', 'zh'];
const peak = (id, slug, name, latitude, longitude) => ({
 id, slug, active: true, is_korona: true, elevation_m: 2000 + id, latitude, longitude,
 peaks_i18n: langs.map(lang => ({ lang, name, description: 'Home map fixture' })),
 mountain_ranges: { slug: 'test-range', mountain_ranges_i18n: langs.map(lang => ({ lang, name: 'Test range' })), countries: { slug: 'poland', code: 'PL', countries_i18n: langs.map(lang => ({ lang, name: 'Poland' })) } },
});
// The last peak has no coordinates and must not appear on the map or in the count.
const peaks = [peak(1, 'rysy', 'Rysy', 49.1794, 20.0881), peak(2, 'sniezka', 'Śnieżka', 50.7359, 15.7399), peak(3, 'no-coords', 'Bez współrzędnych', null, null)];

test.beforeEach(async ({ page }) => {
 await page.route('https://test.supabase.co/**', async route => {
  const u = new URL(route.request().url());
  let data = u.pathname.endsWith('/peaks') ? peaks : [];
  if (u.searchParams.has('slug')) data = data.find(p => p.slug === u.searchParams.get('slug').slice(3)) ?? null;
  await route.fulfill({ json: data });
 });
 await page.route('**.tile.openstreetmap.org/**', r => r.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=', 'base64') }));
});

for (const theme of ['dark', 'light']) test(`homepage map loads near the viewport and links to peaks: ${theme}`, async ({ page }) => {
 await page.addInitScript(theme => { localStorage.setItem('peakguide_lang', 'en'); localStorage.setItem('ui_theme_mode', theme); }, theme);
 await page.goto('/');
 const section = page.locator('#map');
 await expect(section.locator('.map-teaser-count')).toHaveText('Peaks on the map: 2');
 await expect(section.locator('.leaflet-container')).toHaveCount(0);
 await section.locator('.map-teaser-canvas').scrollIntoViewIfNeeded();
 const region = page.getByRole('region', { name: 'Mountains on one map' });
 await expect(region.locator('.leaflet-marker-icon')).toHaveCount(2);
 expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
 await region.locator('.leaflet-marker-icon[title="Rysy"]').click();
 await page.locator('.leaflet-popup').getByRole('link', { name: 'View details' }).click();
 await expect(page).toHaveURL('/peaks/rysy');
});

test('homepage map keeps the full-map link and hides an empty map', async ({ page }) => {
 await page.unroute('https://test.supabase.co/**');
 await page.route('https://test.supabase.co/**', route => route.fulfill({ json: [] }));
 await page.addInitScript(() => localStorage.setItem('peakguide_lang', 'pl'));
 await page.goto('/');
 await page.locator('.map-teaser-button').scrollIntoViewIfNeeded();
 await expect(page.locator('.map-teaser-count')).toHaveCount(0);
 await expect(page.locator('#map .leaflet-container')).toHaveCount(0);
 await page.locator('.map-teaser-button').click();
 await expect(page).toHaveURL('/map');
});

test('weather has the same separation as the map and its heading clears the navbar', async ({ page }) => {
 await page.goto('/#weather');
 const weather = page.locator('#weather');
 const map = page.locator('#map');
 await expect(weather).toBeInViewport();
 const expectedGap = await map.evaluate(el => parseFloat(getComputedStyle(el).marginTop));
 expect(expectedGap).toBeGreaterThanOrEqual(48);
 await expect.poll(async () => {
  const mapBox = await map.boundingBox();
  const weatherBox = await weather.boundingBox();
  return Math.round(weatherBox.y - mapBox.y - mapBox.height);
 }).toBe(expectedGap);
 await expect.poll(() => page.evaluate(() =>
  document.querySelector('#weather h2').getBoundingClientRect().top >=
  document.querySelector('#main-nav').getBoundingClientRect().bottom
 )).toBe(true);
 await expect(weather.locator('.home-weather-link')).toHaveAttribute('href', /^\/weather\?peak=(rysy|sniezka)$/);
});
