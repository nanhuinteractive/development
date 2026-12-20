import { chromium, devices } from 'playwright';
import assert from 'node:assert/strict';

const url = process.env.TEST_LOCAL ? 'http://127.0.0.1:5123/latasteboutique' : 'https://preview.nanhuinteractive.dev/latasteboutique';
const browser = await chromium.launch({headless:true});
const sizes = {
  desktop: {viewport:{width:1440,height:900}},
  mobile: {...devices['Pixel 7'],viewport:{width:390,height:844}},
};
// Test the public build only once its new native anchor is visible.
const probe = await browser.newPage();
const deadline = Date.now()+300000;
let live = false;
while(Date.now()<deadline) {
  try {
    await probe.goto(url,{waitUntil:'domcontentloaded',timeout:15000});
    if(await probe.locator('header .visit-nav a').getAttribute('href',{timeout:3000})==='#visit') {live=true;break}
  } catch {}
  await new Promise(resolve=>setTimeout(resolve,8000));
}
await probe.close();
assert(live,'Updated navigation was not served by the preview host yet.');
console.log('Running checks against',url);
const test = async (device, options, suite) => {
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
    await page.waitForURL(url+route,{timeout:10000});await page.waitForLoadState("load");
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
    await follow(name,mobile?nav('Mobile'):loc('header'));
  };
  const contact={phone:'tel:+17135200027',email:'mailto:info@latasteboutique.com',facebook:'https://www.facebook.com/LaTasteBoutique/',maps:'https://maps.app.goo.gl/iXG9Yc3kMaZpLX8s8'};
  const href=async(el,value)=>{assert.equal(await el.getAttribute('href'),value);await (mobile?el.tap({trial:true}):el.click({trial:true}));passed++};
  const email=async(el,names)=>{
    const u=new URL(await el.getAttribute('href'));
    assert.equal(u.protocol+u.pathname,contact.email);
    for(const n of names)assert(u.searchParams.get('body').includes(n));
    assert.equal(u.searchParams.get('subject'),names.length===1?names[0]:'My La Taste favorites');
    await (mobile?el.tap({trial:true}):el.click({trial:true}));passed++;
  };
  const ready = async route=>{await go(route);await page.waitForLoadState('networkidle',{timeout:3500}).catch(()=>{});await fits()};
  const close=async scope=>{await hit('Close',scope);await scope.waitFor({state:'hidden'})};
  const dialog=name=>role('dialog',name);
  const zoom=async (scope=page)=>{const image=scope.locator('img').first();await image.scrollIntoViewIfNeeded(); await page.waitForFunction(el=>el.complete&&el.naturalWidth>0,await image.elementHandle(),{timeout:4800})};
  if(suite==='links'){
  await check('check six pages and all rendered link targets',async()=>{
    for(const route of ['',...groups.map(g=>routeFor(g[1]))]){
      await ready(route);
      const links=await loc('a').evaluateAll(nodes=>nodes.map(n=>n.href));
      for(const l of links){
        if(Object.values(contact).includes(l))continue;
        const u=new URL(l);
        assert([url,...groups.map(g=>url+routeFor(g[1]))].includes(u.origin+u.pathname),l);
        assert(['','#story','#visit','#main','#top','#collections'].includes(u.hash),l);
      }
      if(route)assert.equal(await loc('article').count(),route==='/collections'?12:3);
      console.log(device,route||'home',links.length,'links',await loc('button:visible').count(),'buttons');
    }
  });
  for (const [name,id] of [['Visit Us','visit'],['Our Story','story'],['Home','top']]){
    await check('primary '+name+' and repeat',async()=>{
      await ready('');
      if(id==='top')await bottom();
      await mainLink(name); await expectAnchor(id);
      if(id==='visit')await top();else await bottom();
      await mainLink(name);await expectAnchor(id);
    });
  }
  for(const [label,id] of [['Visit Us','visit'],['Our Story','story'],['Back to top','top']]){
    await check('footer '+label+' and repeat',async()=>{
      await ready('');
      for(let i=0;i<2;i++){
        await bottom();await follow(label,loc('footer'));await expectAnchor(id);
      }
    });
  }
  await check('skip link',async()=>{await ready('');await page.keyboard.press('Tab');await page.keyboard.press('Enter');await expectAnchor('main')});
  await check('dropdown/drawer dismissal',async()=>{await ready('');await showMenu();
    if(mobile){await href(loc('dialog .phone'),contact.phone);await close(dialog('Navigation'))}
    else {await hit('Collections');await loc('#collection-menu').waitFor({state:'hidden'})}
    await showMenu();await page.keyboard.press('Escape');await loc(mobile?'dialog':'#collection-menu').waitFor({state:'hidden'});
  });
  await check('all primary collection links',async()=>{await ready('');
    for(const [name,slug] of groups){await showMenu();await follow(name,loc(mobile?'dialog':'#collection-menu'));await dest(routeFor(slug));await fits()}
  });
  await check('collection filters',async()=>{await ready('/collections');
    for(const [name,slug] of groups){await follow(slug?name:'All',nav('Collection'));await dest(routeFor(slug));await loc('.filters [aria-current]').filter({hasText:slug?name:'All'}).waitFor();await fits()}
  });
  await check('homepage tiles and shop logos',async()=>{await ready('');
    for(const [name,slug] of groups){
      if(slug)await activate(loc('main .category').filter({hasText:name}));else await follow('View All Collections');
      await dest(routeFor(slug));await activate(loc(slug==='home'?'footer .wordmark':'header .wordmark'));await expectAnchor('top');
    }
  });
  await check('footer collections and Plan Your Visit',async()=>{await ready('');await follow('Collections',nav('Footer'));await dest('/collections');await follow('Plan Your Visit');await expectAnchor('visit')});
  await check('Visit the Boutique link',async()=>{await ready('');await follow('Visit the Boutique');await expectAnchor('visit')});
  await check('address, directions, phone, email, Facebook',async()=>{
    await ready('');
    await href(link(/2417 Rice/),contact.maps);await href(link('Get Directions'),contact.maps);await href(link('(713) 520-0027'),contact.phone);await href(link('info@latasteboutique.com'),contact.email);await href(link('Facebook'),contact.facebook);
  });
  await check('hero Explore Collections and repeat',async()=>{await ready('');for(let i=0;i<2;i++){await top();await follow('Explore Collections');await expectAnchor('collections')}});
  await check('hero slide buttons and CTAs',async()=>{await ready('');await hit('Next slide');await follow('Explore Pottery');await dest('/collections/pottery');await ready('');await hit('Previous slide');await follow('Explore Fragrances');await dest('/collections/fragrance')});
  await check('primary links from collection pages',async()=>{
    for(const [name,id] of [['Home','top'],['Visit Us','visit'],['Our Story','story']]){
      await ready('/collections/bath');await mainLink(name);await expectAnchor(id);
    }
  });
  await check('footer links from collections and back to top on catalog',async()=>{
    for(const [label,id] of [['Visit Us','visit'],['Our Story','story']]){
      await ready('/collections');await follow(label,loc('footer'));await expectAnchor(id);
    }
    await ready('/collections');await bottom();await follow('Back to top',loc('footer'));
    await page.waitForFunction(()=>scrollY<2);
    await follow('Collections',nav('Footer'));await dest('/collections');
  });
  await check('catalog home via each logo',async()=>{
    for(const area of ['footer','header']){
      await ready('/collections/bath');await activate(loc(area+' .wordmark'));await expectAnchor('top');
    }
  });
  await check('search drawer and empty favorites from collections',async()=>{
    await ready('/collections/pottery');await hit('Search the boutique');await role('searchbox','Search pieces').fill('qwertyzzz');await follow('Explore Collections',dialog('Search the boutique'));await dest('/collections');
    await ready('/collections/home');await hit('Favorites (0)');await follow('Explore Collections',dialog('Your favorites'));await dest('/collections');
  });
  } else if(suite==='dialogs'){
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
  } else {
  await check('all search results, saving, and list removal',async()=>{
    await ready('');
    await hit('Search the boutique');
    const search=dialog('Search the boutique');
    const results=search.locator('li');
    assert.equal(await results.count(),12);
    const names=[];
    for(let i=0;i<12;i++){
      const row=results.nth(i);
      const name=(await row.locator('button.result').getAttribute('aria-label')).slice(5);
      names.push(name);
      await hit('View '+name,row);await close(dialog(name));
      await hit('Save '+name+' to favorites',row);
    }
    await close(search);
    await follow('View All Collections');await dest('/collections');
    await hit('Favorites (12)');
    const fav=dialog('Your favorites');
    await email(link('Email My List to La Taste',fav),names);
    for(const name of names){
      await hit('View '+name,fav);await close(dialog(name));await hit('Remove '+name+' from favorites',fav);
    }
    await close(fav);
    await btn('Favorites (0)').waitFor();
  });
  await check('keyboard gallery, slider and overlay dismissal',async()=>{
    await ready('');
    await btn('Next slide').focus();await page.keyboard.press('ArrowRight');
    await link('Explore Pottery').waitFor();
    await page.keyboard.press('ArrowLeft');await link('Explore Collections').waitFor();
    await hit('View boutique photos',loc('.hero'));await page.keyboard.press('Escape');
    await loc('dialog[open]').waitFor({state:'hidden'});
    await hit('Search the boutique');await page.keyboard.press('Escape');await loc('dialog[open]').waitFor({state:'hidden'});
    if(!mobile){
      await hit('Favorites (0)');await dialog('Your favorites').waitFor();
      await page.mouse.click(25,220);await loc('dialog[open]').waitFor({state:'hidden'});
    }
  });
  if(mobile)await check('compact phone 360px',async()=>{
    await page.setViewportSize({width:360,height:740});
    await ready('');await mainLink('Visit Us');await expectAnchor('visit');
    await hit('View boutique photos',loc('#visit'));await fits();await hit('Previous photo');await fits();await hit('Close gallery');
    await ready('/collections');await hit('View Sylvie’s Painted Pottery');
    await fits();await close(dialog('Sylvie’s Painted Pottery'));
    await page.setViewportSize(options.viewport);
  });
  if(!mobile)for(const target of ['maps','facebook']){
    const ext=await ctx.newPage();
    try {
      const res=await ext.goto(contact[target],{waitUntil:'domcontentloaded',timeout:16000});
      console.log('external',target,res?.status(),(await ext.title()).slice(0,100),ext.url().split('?')[0].slice(0,145));
    }catch(e){console.log('external',target,e.message.slice(0,125))}
    await ext.close();
  }
  }
  console.log(device,suite,'actions',passed,'page errors',JSON.stringify(errors.slice(0,8)));
  if(errors.length) process.exitCode=1;
  await ctx.close();
};
try {
  const run = await Promise.allSettled(Object.entries(sizes).flatMap(([device,options])=>['links','dialogs','extras'].map(suite=>test(device,options,suite))));
  for(const result of run) if(result.status==='rejected') {console.error(result.reason); process.exitCode=1;}
} finally {await browser.close()}
