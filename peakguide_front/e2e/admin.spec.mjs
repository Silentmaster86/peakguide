import {test, expect} from '@playwright/test';
import {adminText} from '../src/features/admin/text.js';

for (const lang of ['pl','en','ua','zh']) {
 test(`administrator translations and keyboard editor: ${lang}`, async({page})=>{
  const t=adminText(lang);
  const user={id:'11111111-1111-4111-8111-111111111111',email:'admin@example.test',user_metadata:{}};
  const profile={...user,display_name:'Test admin',role:'admin',is_admin:true};
  await page.addInitScript(({lang,user})=>{
   localStorage.setItem('peakguide_lang',lang);
   localStorage.setItem('sb-test-auth-token',JSON.stringify({access_token:'test-token',refresh_token:'test-refresh',expires_at:Math.floor(Date.now()/1000)+3600,user}));
  },{lang,user});
  await page.route('https://test.supabase.co/**',route=>{
   const url=new URL(route.request().url());
   let data=[];
   if(url.pathname.endsWith('/peaks')) data=[
    {id:1,slug:'sniezka',range_id:1,peaks_i18n:[{lang,name:'Śnieżka'}],trails:[{count:0}],pois:[{count:1}],cover_image_url:'  '},
    {id:2,slug:'rysy',range_id:2,peaks_i18n:[{lang,name:'Rysy'}],trails:[{count:1}],pois:[{count:0}],cover_image_url:'/images/peaks/kgp-01/rysy.webp'},
   ];
   if(url.pathname.endsWith('/user'))data=user;
   if(url.pathname.endsWith('/profiles'))data=url.searchParams.has('id')?profile:[profile];
   return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(data)});
  });
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('/panel');
  const overview=page.getByRole('group',{name:t('Catalogue overview')});
  const missing=overview.getByRole('button',{name:new RegExp(t('Missing photo'))});
  await expect(missing).toContainText('1');
  await missing.click();
  await expect(page.getByRole('button',{name:'Rysy',exact:true})).toHaveCount(0);
  const search=page.getByRole('searchbox',{name:t('Search peaks')});
  await search.fill('sniezka');
  await page.getByRole('button',{name:'Śnieżka',exact:true}).click();
  await expect(page.getByRole('dialog').getByRole('textbox',{name:t('Slug'),exact:true})).toHaveValue('sniezka');
  await page.keyboard.press('Escape');
  await search.fill('');
  await overview.getByRole('button',{name:new RegExp(t('Without POIs'))}).click();
  await expect(page.getByRole('button',{name:'Rysy',exact:true})).toBeVisible();
  const add=page.getByRole('button',{name:t('+ Add peak')});
  await add.click();
  const dialog=page.getByRole('dialog',{name:t('Add Peak')});
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button',{name:t('Close')})).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(dialog.getByRole('textbox',{name:t('Tips')})).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button',{name:t('Close')})).toBeFocused();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(add).toBeFocused();
  expect(errors).toEqual([]);
 });
}
