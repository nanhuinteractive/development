import { chromium, devices } from 'playwright';
import assert from 'node:assert/strict';

const url = 'https://preview.nanhuinteractive.dev/latasteboutique';
const browser = await chromium.launch({headless:true});
const sizes = {
  desktop: {viewport:{width:1440,height:900}},
  mobile: {...devices['Pixel 7'],viewport:{width:390,height:844}},
};
const test = async (device, options) => {
  const ctx = await browser.newContext({...options, locale:'en-US'});
  const page = await ctx.newPage();
  page.setDefaultTimeout(6500);
  page.setDefaultNavigationTimeout(20000);
  const errors = [];
  page.on('pageerror', err => errors.push(err.message.slice(0,120)));
  page.on('response', response => {
    if(response.url().startsWith(url) && response.status()>=400) errors.push([response.status(),response.url().split('?')[0]]);
  });
  const go = async (suffix='') => {
    const response = await page.goto(url+suffix,{waitUntil:'load'});
    assert.equal(response.status(),200);
    await page.locator('main h1').waitFor();
  };
  for (const dest of ['', '/collections','/collections/pottery','/collections/bath','/collections/fragrance','/collections/home']) {
    await go(dest);
    console.log(device,dest||'home',await page.title(),await page.locator('a:visible,button:visible').count(),'controls, overflow',await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth));
    assert.match(await page.title(),/La Taste/);
  }
  await go();
  await page.getByRole('button',{name:'Search the boutique'}).click();
  await page.getByRole('searchbox').fill('candles');
  await page.getByRole('button',{name:'View Colorful Taper Candles'}).click();
  await page.getByRole('dialog',{name:'Colorful Taper Candles'}).waitFor();
  console.log(device,'opened search and detail');
  console.log(device,'page errors',JSON.stringify(errors.slice(0,8)));
  await ctx.close();
};
try {
  const run = await Promise.allSettled(Object.entries(sizes).map(args=>test(...args)));
  for(const result of run) if(result.status==='rejected') {console.error(result.reason); process.exitCode=1;}
} finally {await browser.close()}
