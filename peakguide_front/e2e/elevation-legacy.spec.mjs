import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import {readFileSync} from 'node:fs';
import {profileText} from '../src/features/elevation/text.js';
import {localeFor} from '../src/utils/format.js';
const fixture=JSON.parse(readFileSync(new URL('../../docs/catalogue/elevation-profiles/legacy-01/public-binding.json',import.meta.url),'utf8'));
for(const [i,lang] of ['pl','en','ua','zh'].entries())test(`legacy profiles preserve complete tracks and Krivan warning: ${lang}`,async({page})=>{
 test.setTimeout(120000);
 await page.setViewportSize({width:lang==='ua'?320:(i%2?1440:390),height:1000});
 await page.addInitScript(({lang,theme})=>{localStorage.setItem('peakguide_lang',lang);localStorage.setItem('ui_theme_mode',theme);},{lang,theme:i%2?'dark':'light'});
 await page.route('**.tile.openstreetmap.org/**',route=>route.fulfill({contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=','base64')}));
 await page.route('https://test.supabase.co/**',route=>{
  const u=new URL(route.request().url()),table=u.pathname.split('/').at(-1);let data=fixture[table]||[];
  for(const key of ['peak_id','trail_id'])if(u.searchParams.has(key))data=data.filter(r=>r[key]===Number(u.searchParams.get(key).slice(3)));
  if(u.searchParams.has('slug'))data=data.find(r=>r.slug===u.searchParams.get('slug').slice(3))||null;
  if(table==='trail_access')data=data[0]||null;
  return route.fulfill({json:data});
 });
 for(const trail of fixture.trails){
  const peak=fixture.peaks.find(p=>p.id===trail.peak_id),data=JSON.parse(readFileSync(new URL(`../src/features/elevation/data/${trail.slug}.json`,import.meta.url),'utf8'));
  await page.goto(`/peaks/${peak.slug}?tab=trails&trail=${trail.slug}`);
  let warning;
  if(peak.slug==='krivan'){
   warning=fixture.trail_access.find(a=>a.trail_id===trail.id).trail_access_i18n.find(t=>t.lang===lang).warnings;
   await expect(page.getByText(warning,{exact:true})).toBeAttached();
   const details=page.locator('.practical-details');if(await details.count())await details.first().locator('summary').click();
   await expect(page.getByText(warning,{exact:true})).toBeVisible();
  }
  const widget=page.locator('.elevation-profile');await widget.locator('summary').first().click();
  const slider=widget.getByRole('slider',{name:profileText[lang].point});await slider.focus();await page.keyboard.press('End');await expect(slider).toHaveValue(String(data.point_count-1));
  const last=data.segments.at(-1).at(-1),n=(v,d)=>new Intl.NumberFormat(localeFor(lang),{maximumFractionDigits:d}).format(v);
  await expect(slider).toHaveAttribute('aria-valuetext',`${n(last[3]/1000,2)} km · ${n(last[2],1)} m`);
  await expect(widget.locator('path.elevation-line')).toHaveCount(data.segments.length);
  await expect(widget.getByRole('link')).toHaveAttribute('href',data.source_url);
  if(data.has_discontinuities)await expect(widget.getByText(profileText[lang].gaps,{exact:true})).toBeVisible();
  if(warning)await expect(page.getByText(warning,{exact:true})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  expect((await new AxeBuilder({page}).analyze()).violations).toEqual([]);
 }
});
