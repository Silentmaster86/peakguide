import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { accessNotices, accessNoticeLabels } from '../src/features/access-notices/notices.js';

const notice = accessNotices[0];
const langs = ['pl', 'en', 'ua', 'zh'];
const peak = {
  id: 44, slug: 'sokolik-wielki', active: true, is_korona: false,
  elevation_m: 642, latitude: 50.8697, longitude: 15.8679,
  peaks_i18n: langs.map(lang => ({ lang, name: 'Sokolik Wielki', description: 'Fixture peak description' })),
  mountain_ranges: { id: 8, slug: 'rudawy-janowickie',
    mountain_ranges_i18n: langs.map(lang => ({ lang, name: 'Rudawy Janowickie' })),
    countries: { code: 'PL', slug: 'poland', countries_i18n: langs.map(lang => ({ lang, name: 'Polska' })) },
  },
};

test.beforeEach(async ({ page }) => {
  await page.route('**.tile.openstreetmap.org/**', route => route.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=','base64') }));
  await page.route('https://test.supabase.co/**', route => {
    const url = new URL(route.request().url());
    const table = url.pathname.split('/').at(-1);
    const data = table === 'peaks' ? (url.searchParams.has('slug') ? peak : [peak]) : [];
    return route.fulfill({ json: data });
  });
});

for (const lang of langs) for (const theme of ['light', 'dark']) {
  test(`access notice persists across tabs with source dates: ${lang}, ${theme}`, async ({ page }, testInfo) => {
    const width = testInfo.project.name === 'mobile' ? 320 : 1440;
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(({ lang, theme }) => {
      localStorage.setItem('peakguide_lang', lang);
      localStorage.setItem('ui_theme_mode', theme);
    }, { lang, theme });
    await page.goto('/peaks/sokolik-wielki');
    const region = page.getByRole('region', { name: notice.text[lang].title });
    await expect(region).toBeVisible();
    await expect(region.getByText(notice.text[lang].body, { exact: true })).toBeVisible();
    await expect(region.locator('time')).toHaveCount(2);
    await expect(region.locator('time').nth(0)).toHaveAttribute('datetime', '2024-11-02');
    await expect(region.locator('time').nth(1)).toHaveAttribute('datetime', '2026-11-28');
    for (const [label, href] of [[accessNoticeLabels[lang].source, notice.source_url], [accessNoticeLabels[lang].latest, notice.manager_url]]) {
      const link = region.getByRole('link', { name: label, exact: true });
      await expect(link).toHaveAttribute('href', href);
      await link.focus();
      await expect(link).toBeFocused();
    }
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.locator('.peak-detail-tabs button').nth(1).click();
    await expect(page).toHaveURL(/tab=trails/);
    await expect(region).toBeVisible();
    await page.locator('.peak-detail-tabs button').nth(2).click();
    await expect(page).toHaveURL(/tab=pois/);
    await expect(region).toBeVisible();
    if (process.env.ACCESS_REVIEW_DIR && ['pl', 'zh'].includes(lang)) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `${process.env.ACCESS_REVIEW_DIR}/${lang}-${theme}-${testInfo.project.name}.png`, fullPage: true });
    }
  });
}
