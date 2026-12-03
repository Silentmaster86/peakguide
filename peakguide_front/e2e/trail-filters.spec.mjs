import { test, expect } from '@playwright/test';

const langs = ['pl', 'en', 'ua', 'zh'];
const i18n = name => langs.map(lang => ({ lang, name }));
const range = { slug: 'tatry', mountain_ranges_i18n: i18n('Tatry'), countries: { slug: 'poland', code: 'PL', countries_i18n: i18n('Poland') } };
const trail = (id, slug, difficulty, time_min, elevation_gain_m) => ({ id, peak_id: id, slug, difficulty, time_min, elevation_gain_m, distance_km: 8, start_point_name: 'Start', active: true, trails_i18n: i18n(`Trail ${slug}`), peaks: { id, slug: `peak-${slug}`, peaks_i18n: i18n(`Peak ${slug}`), mountain_ranges: range } });
// No easy trail and no 500–1000 m gain: those chips must not be offered.
const trails = [trail(1, 'long-hard', 'hard', 480, 1450), trail(2, 'short-moderate', 'moderate', 150, 400), trail(3, 'no-gain', null, 240, null), trail(4, 'no-time', null, null, 1200)];

test.beforeEach(async ({ page }) => {
 await page.route('https://test.supabase.co/**', route => route.fulfill({ json: new URL(route.request().url()).pathname.endsWith('/trails') ? trails : [] }));
});

test('homepage chips filter featured trails and carry the filter to the trails page', async ({ page }) => {
 await page.addInitScript(() => localStorage.setItem('peakguide_lang', 'en'));
 await page.goto('/');
 const group = page.getByRole('group', { name: 'Filter trails' });
 await expect(group.getByRole('button')).toHaveText(['All', 'Moderate', 'Hard', 'Up to 3 h', '3–6 h', 'Over 6 h', '↑ up to 500 m', '↑ over 1000 m']);
 const cards = page.locator('.home-trail-card');
 await expect(cards).toHaveCount(3);
 await group.getByRole('button', { name: '↑ over 1000 m' }).click();
 await expect(group.getByRole('button', { name: '↑ over 1000 m' })).toHaveAttribute('aria-pressed', 'true');
 await expect(cards).toHaveCount(2);
 await expect(cards.locator('h3')).toHaveText(['Trail long-hard', 'Trail no-time']);
 await group.getByRole('button', { name: 'Over 6 h' }).click();
 await expect(cards).toHaveCount(1);
 await page.getByRole('link', { name: /All trails/ }).click();
 await expect(page).toHaveURL('/trails?time=long');
 await expect(page.getByRole('combobox', { name: 'Any duration' })).toHaveValue('long');
 await expect(page.locator('.trails-results-bar strong')).toHaveText('1');
});

test('trails page combines difficulty, duration and elevation gain filters', async ({ page }) => {
 await page.addInitScript(() => localStorage.setItem('peakguide_lang', 'en'));
 await page.goto('/trails');
 const count = page.locator('.trails-results-bar strong');
 await expect(count).toHaveText('4');
 await expect(page.locator('.trails-filter-note')).toHaveCount(0);
 await page.getByRole('combobox', { name: 'Any elevation gain' }).selectOption('high');
 await expect(count).toHaveText('2');
 await expect(page.locator('.trails-filter-note')).toBeVisible();
 await page.getByRole('combobox', { name: 'All difficulties' }).selectOption('hard');
 await expect(count).toHaveText('1');
 await expect(page).toHaveURL(/gain=high/);
 await expect(page).toHaveURL(/difficulty=hard/);
 await page.getByRole('button', { name: 'Clear filters' }).click();
 await expect(count).toHaveText('4');
 await page.getByRole('combobox', { name: 'Any duration' }).selectOption('medium');
 await expect(page.getByRole('link', { name: /Trail no-gain/ })).toBeVisible();
 await expect(count).toHaveText('1');
});

for (const lang of langs) test(`trail filters are translated and fit a phone: ${lang}`, async ({ page }) => {
 const labels = { pl: ['Filtruj trasy', 'Ponad 6 h', 'Dowolny czas'], en: ['Filter trails', 'Over 6 h', 'Any duration'], ua: ['Фільтрувати маршрути', 'Понад 6 год', 'Будь-яка тривалість'], zh: ['筛选路线', '6 小时以上', '任意时长'] }[lang];
 await page.addInitScript(l => localStorage.setItem('peakguide_lang', l), lang);
 await page.setViewportSize({ width: 390, height: 844 });
 await page.goto('/');
 const group = page.getByRole('group', { name: labels[0] });
 await group.scrollIntoViewIfNeeded();
 await group.getByRole('button', { name: labels[1] }).click();
 await expect(page.locator('.home-trail-card')).toHaveCount(1);
 expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
 await page.goto('/trails?time=long');
 await expect(page.getByRole('combobox', { name: labels[2] })).toHaveValue('long');
 expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});
