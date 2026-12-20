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
  let passed = 0;
  const mobile = device==='mobile';
  const role = (r,name,scope=page) => scope.getByRole(r,{name,exact:typeof name==='string'});
  const btn = (name,scope) => role('button',name,scope);
  const link = (name,scope) => role('link',name,scope);
  const nav = name=>role('navigation',name);
  const loc = css => page.locator(css);
  const activate = async el => {
    await el.waitFor({state:'visible'});
    if (mobile) await el.tap(); else await el.click();
    passed++;
  };
  const hit = async (name,scope)=>activate(btn(name,scope));
  const follow = async (name,scope)=>activate(link(name,scope));
  const dest = async route=>{
    await page.waitForURL(url+route,{timeout:10000});
    await loc(route.startsWith('/collections')?'main .pieces':'main .hero').waitFor();
    assert.equal(await loc('dialog[open]').count(),0);
  };
  const expectAnchor = async id=>{
    await dest('#'+id);
    await page.waitForFunction(id=>{
      const target=document.getElementById(id);
      const y=target?.getBoundingClientRect().top;
      const header=document.querySelector('header').getBoundingClientRect().bottom;
      const end=Math.abs(document.documentElement.scrollHeight-innerHeight-scrollY)<3;
      return (id==='top'||id==='main')?scrollY<2:Math.abs(y-header)<3||(end&&y>=header-1&&y<innerHeight*0.75);
    },id,{timeout:3500});
  };
  const bottom = async()=>{await page.keyboard.press('End');await page.waitForFunction(()=>Math.abs(document.documentElement.scrollHeight-innerHeight-scrollY)<3,null,{timeout:3000})};
  const top = async()=>{await page.keyboard.press('Home');await page.waitForFunction(()=>scrollY<2,null,{timeout:3000})};
  const fits = async () => {
    const excess=await page.evaluate(()=>[document.documentElement,...document.querySelectorAll('dialog[open]')].map(e=>e.scrollWidth-e.clientWidth));
    assert(excess.every(n=>n<3),'horizontal overflow '+JSON.stringify(excess));
  };
  const check = async(label,fn)=>{
    try {
      await fn();await fits();console.log('PASS',device,label,passed);
    } catch(e) {
      console.log('FAIL',device,label,page.url(),String(e).slice(0,430).replace(/\s+/g,' '),await page.evaluate(()=>[Math.round(scrollY),document.querySelector('dialog[open]')?.ariaLabel,document.querySelector('main h1')?.innerText]).catch(()=>[]));
      process.exitCode=1;
    }
  };
  const groups=[['French Pottery','pottery'],['Bath & Body','bath'],['Fine Fragrances','fragrance'],['Home & Gifts','home'],['All Collections','']];
  const routeFor = slug=>'/collections'+(slug?'/'+slug:'');
  const showMenu = async () => {
    await hit(mobile?'Open menu':'Collections');
    await loc(mobile?'dialog .mobile-nav':'#collection-menu').waitFor();
  };
  const mainLink=async name=>{
    if(mobile) await showMenu();
    await follow(name,nav(mobile?'Mobile':'Main'));
  };
  const contact={phone:'tel:+17135200027',email:'mailto:info@latasteboutique.com',facebook:'https://www.facebook.com/LaTasteBoutique/',maps:'https://maps.app.goo.gl/iXG9Yc3kMaZpLX8s8'};
  const href=async(el,value)=>{assert.equal(await el.getAttribute('href'),value);await el.click({trial:true});passed++};
  const email=async(el,names)=>{
    const u=new URL(await el.getAttribute('href'));
    assert.equal(u.protocol+u.pathname,contact.email);
    for(const n of names)assert(u.searchParams.get('body').includes(n));
    assert.equal(u.searchParams.get('subject'),names.length===1?names[0]:'My La Taste favorites');
    await el.click({trial:true});passed++;
  };
  const ready = async route=>{await go(route);await page.waitForLoadState('networkidle',{timeout:3500}).catch(()=>{});await fits()};
  const close=async scope=>{await hit('Close',scope);await scope.waitFor({state:'hidden'})};
  const dialog=name=>role('dialog',name);
  const zoom=async (scope=page)=>{const image=scope.locator('img').first();await image.scrollIntoViewIfNeeded(); await page.waitForFunction(el=>el.complete&&el.naturalWidth>0,await image.elementHandle(),{timeout:4800})};
  await check('gallery all nine photos, both arrows, wrap, links and close',async()=>{
    await ready('');
    const gallery=dialog('La Taste photo gallery');
    await hit('View boutique photos',loc('.hero'));
    const titles=['Inside La Taste','Pottery by Sylvie','Fragonard’s Belle d’Amour','The Fragonard shelves','Mistral bath and body','At the candy counter','A morning on Rice Boulevard','A look through the window','2417 Rice Boulevard'];
    for(let i=0;i<9;i++){
      await role('heading',titles[i],gallery).waitFor();await zoom(gallery);await fits();
      await href(gallery.getByRole('link'),[0,1,2,6].includes(i)?contact.facebook:contact.maps);
      await hit('Next photo',gallery);
    }
    await role('heading',titles[0],gallery).waitFor();
    await hit('Previous photo',gallery);await role('heading',titles[8],gallery).waitFor();
    await page.keyboard.press('ArrowRight');await role('heading',titles[0],gallery).waitFor();
    await page.keyboard.press('ArrowLeft');await role('heading',titles[8],gallery).waitFor();
    await hit('Close gallery');await gallery.waitFor({state:'hidden'});
    await hit('View boutique photos',loc('#visit'));await role('heading',titles[8],gallery).waitFor();
    await page.keyboard.press('Escape');await gallery.waitFor({state:'hidden'});
    for(const i of [1,2]){
      await hit('Next slide'); await hit('View boutique photos',loc('.hero'));
      await role('heading',titles[i],gallery).waitFor();await hit('Close gallery');
    }
  });
  await check('all 12 detail buttons, inquiries, calls and hearts',async()=>{
    await ready('/collections');
    const cards=loc('.piece'); assert.equal(await cards.count(),12);
    for(let i=0;i<12;i++){
      const card=cards.nth(i);
      const name=(await card.locator('.piece-name').textContent()).trim();
      await hit('View '+name,card);
      const details=dialog(name);
      await role('heading',name,details).waitFor();await zoom(details);await fits();
      await email(link('Email the Boutique',details),[name]);
      await href(details.locator('.phone'),contact.phone);
      await hit('Save '+name+' to favorites',details);
      await btn('Remove '+name+' from favorites',details).waitFor();
      await close(details);
      await hit('Remove '+name+' from favorites',card);
      await btn('Save '+name+' to favorites',card).waitFor();
    }
    await btn('Favorites (0)').waitFor();
  });
  await check('empty favorites CTA',async()=>{
    await ready('');
    await hit('Favorites (0)');await follow('Explore Collections',dialog('Your favorites'));await dest('/collections');
  });
  await check('search, unmatched entry, empty CTA',async()=>{
    await ready(''); await hit('Search the boutique');
    const drawer=dialog('Search the boutique');
    const input=role('searchbox','Search pieces',drawer);
    await input.fill('L\'Occitane');await btn('View L’Occitane Gift Sets',drawer).waitFor();
    await input.fill('Fragonard');await btn('View Fleur de Citronnier',drawer).waitFor();
    await input.fill('qqxxunknown');await drawer.getByText('0 matches').waitFor();
    await follow('Explore Collections',drawer);await dest('/collections');
  });
  await check('search to detail, return, hearts and persistence',async()=>{
    await ready('');
    const first='Wildflower Teapot',second='Colorful Taper Candles';
    const drawer=dialog('Search the boutique');
    await hit('Search the boutique');const input=role('searchbox','Search pieces',drawer);
    await input.fill('Wildflower');await hit('Save '+first+' to favorites',drawer);
    await input.fill('candles');await hit('View '+second,drawer);
    await hit('Save '+second+' to favorites',dialog(second));await close(dialog(second));assert.equal(await input.inputValue(),'candles');
    await close(drawer);await btn('Favorites (2)').waitFor();
    await page.reload({waitUntil:'load'});await hit('Favorites (2)');
    const fav=dialog('Your favorites');
    await email(link('Email My List to La Taste',fav),[first,second]);await hit('View '+first,fav);
    await page.keyboard.press('Escape');await dialog(first).waitFor({state:'hidden'});
    await hit('Remove '+first+' from favorites',fav);await email(link('Email My List to La Taste',fav),[second]);
    await hit('Remove '+second+' from favorites',fav);await close(fav);
    await btn('Favorites (0)').waitFor();
  });
  await check('category product buttons',async()=>{
    for(const [,slug] of groups.slice(0,4)){
      await ready(routeFor(slug));const cards=loc('.piece');
      for(let i=0;i<3;i++){
        const card=cards.nth(i);const name=(await card.locator('.piece-name').textContent()).trim();
        await hit('Save '+name+' to favorites',card);await hit('Remove '+name+' from favorites',card);
        await hit('View '+name,card);await role('heading',name,dialog(name)).waitFor();await close(dialog(name));
      }
    }
  });
  console.log(device,'page errors',JSON.stringify(errors.slice(0,8)));
  await ctx.close();
};
try {
  const run = await Promise.allSettled(Object.entries(sizes).map(args=>test(...args)));
  for(const result of run) if(result.status==='rejected') {console.error(result.reason); process.exitCode=1;}
} finally {await browser.close()}
