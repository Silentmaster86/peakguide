import { test, expect } from '@playwright/test';

test('records survive refresh, count only KGP, and failed saves can be retried', async ({ page }, info) => {
  test.setTimeout(90000);
  const user = { id: '11111111-1111-4111-8111-111111111111', email: 'hiker@example.test', user_metadata: {} };
  await page.addInitScript(user => {
    localStorage.setItem('peakguide_lang', 'pl');
    if (!sessionStorage.getItem('guest')) localStorage.setItem('sb-test-auth-token', JSON.stringify({
      access_token: 'test-token', refresh_token: 'test-refresh', expires_at: Math.floor(Date.now()/1000)+3600, user,
    }));
  }, user);
  const peaks = ['rysy', 'leskowiec'].map((slug, i) => ({
    id: i+1, slug, active: true, is_korona: i===0, elevation_m: i===0 ? 2499 : 922,
    peaks_i18n: [{ lang: 'pl', name: i===0 ? 'Rysy' : 'Leskowiec' }],
  }));
  const marked = new Set([2]);
  let fail = true;
  await page.route('https://test.supabase.co/**', async route => {
    const req = route.request();
    const url = new URL(req.url());
    const table = url.pathname.split('/').pop();
    let json = [];
    if (table === 'user') json = user;
    if (table === 'profiles') json = { ...user, role: 'user', is_admin: false };
    if (table === 'peaks') json = url.searchParams.has('slug') ? peaks.find(p => 'eq.'+p.slug===url.searchParams.get('slug')) : peaks;
    if (table === 'personal_summits') {
      if (req.method() === 'POST') {
        if (fail) { fail = false; return route.fulfill({ status: 400, json: { message: 'fixture failure' } }); }
        expect(req.postDataJSON().user_id).toBe(user.id);
        marked.add(req.postDataJSON().peak_id);
      } else {
        expect(url.searchParams.get('user_id')).toBe('eq.'+user.id);
        if (req.method() === 'DELETE') marked.delete(Number(url.searchParams.get('peak_id').slice(3)));
        json = [...marked].map(peak_id => ({ peak_id }));
      }
    }
    await route.fulfill({ json });
  });
  const card = page.locator('.personal-summits');
  await page.goto('/peaks/rysy');
  await card.getByRole('button', {name:'Oznacz jako zdobyty'}).click();
  await expect(card.getByRole('alert')).toBeVisible();
  await card.getByRole('button', {name:'Oznacz jako zdobyty'}).click();
  await page.reload();
  await expect(card.getByRole('button', { name: 'Cofnij zdobycie' })).toBeVisible();
  await page.goto('/');
  await expect(card.getByRole('progressbar')).toHaveAttribute('value','1');
  await expect(card.getByRole('progressbar')).toHaveAttribute('max','1');
  await card.scrollIntoViewIfNeeded();
  await card.screenshot({ path: info.outputPath('kgp-progress.png') });
  await card.getByRole('link').click();
  await expect(card.getByRole('link')).toHaveCount(2);
  await expect(card).toContainText('Zdobyte: 2, w tym z Korony Gór Polski: 1');
  await expect(card.locator('.summit-badge')).toHaveCount(1);
  await expect(card.getByRole('progressbar')).toHaveAttribute('value', '1');
  await card.getByRole('link', {name:'Rysy'}).click();
  await card.getByRole('button', {name:'Cofnij zdobycie'}).click();
  await expect(card.getByRole('button', {name:'Oznacz jako zdobyty'})).toBeVisible();
  await page.goto('/');
  await expect(card.getByRole('progressbar')).toHaveAttribute('value','0');
  marked.clear();
  await page.goto('/panel');
  await expect(card.getByRole('link', {name:'Przeglądaj szczyty'})).toHaveAttribute('href','/peaks');
  await expect(card.getByRole('progressbar')).toHaveAttribute('value','0');
  await page.evaluate(() => { sessionStorage.setItem('guest','1');localStorage.removeItem('sb-test-auth-token'); });
  await page.reload();
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
  await expect(card).toHaveCount(0);
});
