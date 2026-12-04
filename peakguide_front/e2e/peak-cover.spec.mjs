import { test, expect } from '@playwright/test';

const peaks = [
  { id: 16, slug: 'rysy', name: 'Rysy' },
  { id: 27, slug: 'sleza', name: 'Ślęża' },
].map(({ id, slug, name }) => ({
  id, slug, active: true, is_korona: true,
  peaks_i18n: [{ lang: 'pl', name }],
  cover_image_url: `/images/peaks/kgp-01/${slug}.webp`,
  cover_image_author: 'Test author',
}));

for (const peak of peaks) {
  test(`catalogue and detail preserve the full photograph of ${peak.slug}`, async ({ page }) => {
    await page.route('https://test.supabase.co/**', route => {
      const url = new URL(route.request().url());
      const data = url.pathname.endsWith('/peaks') ? (url.searchParams.has('slug') ? peak : peaks) : [];
      return route.fulfill({ json: data });
    });
    await page.goto('/peaks');
    const card = page.locator(`.catalogue-entry[href="/peaks/${peak.slug}"]`);
    await expect(card.locator('img')).toHaveCSS('object-fit', 'contain');
    await card.click();
    const image = page.locator('figure img').first();
    await expect(image).toBeVisible();
    await image.evaluate(el => el.decode());
    const dimensions = await image.evaluate(el => ({
      width: el.clientWidth, height: el.clientHeight,
      ratio: el.naturalWidth / el.naturalHeight, viewport: window.innerWidth,
    }));
    expect(Math.abs(dimensions.width - dimensions.height * dimensions.ratio)).toBeLessThan(3);
    expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.height).toBeLessThanOrEqual(360);
    await expect(page.locator('figcaption')).toContainText('Test author');
  });
}
