import { test, expect } from '@playwright/test';

const langs = ['pl', 'en', 'ua', 'zh'];
const i18n = name => langs.map(lang => ({ lang, name }));
const range = (slug, country, code) => ({ slug, mountain_ranges_i18n: i18n(slug), countries: { slug: country, code, flag_emoji: '', countries_i18n: i18n(country) } });
const trail = (id, peakId, peakSlug, slug, start, r) => ({ id, peak_id: peakId, slug, start_point_name: start, distance_km: 5.5, time_min: 150, elevation_gain_m: 600, active: true, trails_i18n: i18n(`Trail ${slug}`), peaks: { id: peakId, slug: peakSlug, peaks_i18n: i18n(peakSlug), mountain_ranges: r } });
const sudety = range('sudety', 'poland', 'PL'), snowdonia = range('snowdonia', 'wales', 'GB');
const trails = [
 trail(1, 10, 'sniezka', 'from-pass', 'Przełęcz Okraj', sudety),
 trail(2, 11, 'kowadlo', 'from-pass-2', 'Przełęcz Okraj', sudety),
 trail(3, 12, 'yr-wyddfa', 'llanberis', 'Llanberis', snowdonia),
 trail(4, 12, 'yr-wyddfa', 'pyg', 'Pen-y-Pass', snowdonia),
];
const poi = (id, type, peakId, trailId, name, lat, lon, peakSlug) => ({ id, type_id: 0, peak_id: peakId, trail_id: trailId, latitude: lat, longitude: lon, google_maps_url: null, active: true, pois_i18n: i18n(name), poi_types: { slug: type }, peaks: { id: peakId, slug: peakSlug, active: true } });
const pois = [
 poi(1, 'trailhead', 10, null, 'Okraj trailhead', 50.74, 15.79, 'sniezka'),
 poi(2, 'parking', 12, 4, 'Pen-y-Pass car park', 53.08, -4.02, 'yr-wyddfa'),
 poi(3, 'parking', 12, null, 'Peak-level car park', 53.1, -4.1, 'yr-wyddfa'),
 poi(4, 'shelter', 10, null, 'Hut', 50.73, 15.74, 'sniezka'),
 poi(5, 'trailhead', 11, null, 'No coordinates', null, null, 'kowadlo'),
];

test.beforeEach(async ({ page }) => {
 await page.route('https://test.supabase.co/**', route => {
  const path = new URL(route.request().url()).pathname;
  route.fulfill({ json: path.endsWith('/trails') ? trails : path.endsWith('/pois') ? pois : [] });
 });
 await page.route('**.tile.openstreetmap.org/**', r => r.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=', 'base64') }));
});

test('trailheads group trails by start point, attribute only matching access points and filter', async ({ page }) => {
 const errors = []; page.on('pageerror', e => errors.push(e.message));
 await page.addInitScript(() => localStorage.setItem('peakguide_lang', 'en'));
 await page.goto('/trailheads');
 await expect(page.getByRole('heading', { level: 1, name: 'Trailheads' })).toBeVisible();
 const cards = page.locator('.trailhead-card');
 await expect(cards).toHaveCount(3);
 const okraj = cards.filter({ has: page.getByRole('heading', { name: 'Przełęcz Okraj' }) });
 await expect(okraj.locator('.trailhead-routes > li')).toHaveCount(2);
 // Peak 10 has a single trail, so its peak-level trailhead belongs to this start; the hut is not an access point.
 await expect(okraj.locator('.trailhead-access li')).toHaveText([/Okraj trailhead/]);
 const pyg = cards.filter({ has: page.getByRole('heading', { name: 'Pen-y-Pass' }) });
 await expect(pyg.locator('.trailhead-access li')).toHaveText([/Pen-y-Pass car park/]);
 await expect(pyg.getByRole('link', { name: 'Open in Google Maps' })).toHaveAttribute('href', /query=53\.08,-4\.02/);
 await expect(cards.filter({ has: page.getByRole('heading', { name: 'Llanberis' }) }).locator('.trailhead-access')).toHaveCount(0);
 await expect(page.locator('.trailheads-map .leaflet-marker-icon')).toHaveCount(3);
 const historyLength = await page.evaluate(() => history.length);
 await page.getByRole('combobox', { name: 'All countries' }).selectOption('wales');
 await expect(cards).toHaveCount(2);
 await page.getByRole('searchbox', { name: /Search places/ }).fill('Snowdon');
 await expect(cards).toHaveCount(2);
 await page.getByRole('searchbox', { name: /Search places/ }).fill('pyg');
 expect(await page.evaluate(() => history.length)).toBe(historyLength);
 await expect(cards).toHaveCount(1);
 await pyg.getByRole('link', { name: 'Trail pyg' }).click();
 await expect(page).toHaveURL('/peaks/yr-wyddfa?tab=trails&trail=pyg');
 expect(errors).toEqual([]);
});

for (const lang of langs) test(`trailheads page and navigation are translated and fit a phone: ${lang}`, async ({ page }) => {
 const title = { pl: 'Punkty startowe', en: 'Trailheads', ua: 'Стартові точки', zh: '起点' }[lang];
 await page.addInitScript(l => localStorage.setItem('peakguide_lang', l), lang);
 await page.setViewportSize({ width: 390, height: 844 });
 await page.goto('/');
 await expect(page.locator('.home-quick-card')).toHaveCount(6);
 await expect(page.locator('.home-quick-card[href="/weather"]')).toBeVisible();
 await page.locator('.home-quick-card[href="/trailheads"]').click();
 await expect(page).toHaveURL('/trailheads');
 await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();
 await expect(page.locator('.trailhead-card')).toHaveCount(3);
 expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
 await page.locator('#main-nav').getByRole('button').last().click();
 await expect(page.getByRole('menuitem', { name: title })).toHaveAttribute('href', '/trailheads');
 await expect(page.getByRole('menuitem', { name: title })).not.toHaveAttribute('aria-disabled', 'true');
});

test('trailheads keep the list when access points fail and show retry when trails fail', async ({ page }) => {
 let failTrails = true;
 await page.route('**/rest/v1/pois?**', r => r.fulfill({ status: 500, json: { message: 'offline' } }));
 await page.route('**/rest/v1/trails?**', r => r.fulfill(failTrails ? { status: 500, json: { message: 'offline' } } : { json: trails }));
 await page.addInitScript(() => localStorage.setItem('peakguide_lang', 'en'));
 await page.goto('/trailheads');
 await expect(page.getByRole('alert')).toHaveText('Could not load trailheads.');
 failTrails = false;
 await page.getByRole('button', { name: 'Retry' }).click();
 await expect(page.locator('.trailhead-card')).toHaveCount(3);
 await expect(page.locator('.trailheads-map')).toHaveCount(0);
});

test('six quick cards form two rows of three on desktop', async ({ page }) => {
 await page.addInitScript(() => localStorage.setItem('peakguide_lang', 'en'));
 await page.setViewportSize({ width: 1440, height: 900 });
 await page.goto('/');
 await expect(page.locator('.home-quick-card')).toHaveCount(6);
 const tops = await page.locator('.home-quick-card').evaluateAll(cards => cards.map(c => Math.round(c.getBoundingClientRect().top)));
 expect(new Set(tops).size).toBe(2);
 expect(tops.filter(t => t === tops[0])).toHaveLength(3);
});

test('trailheads immediately follow trails in both navigation layouts', async ({ page }) => {
 await page.setViewportSize({ width: 1440, height: 900 });
 await page.goto('/');
 const nav = page.locator('#main-nav');
 await expect(nav.locator('a[href="/trails"] + a[href="/trailheads"]')).toBeVisible();
 await page.setViewportSize({ width: 390, height: 844 });
 await nav.getByRole('button', { name: /Więcej|More/ }).click();
 await expect(nav.locator('[role="menuitem"][href="/trails"] + [href="/trailheads"]')).toBeVisible();
});
