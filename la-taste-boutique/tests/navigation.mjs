import { chromium, devices } from 'playwright';
import assert from 'node:assert/strict';

const url = process.env.TEST_LOCAL ? 'http://127.0.0.1:5123/latasteboutique' : 'https://preview.nanhuinteractive.dev/latasteboutique';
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
    await follow(name,mobile?nav('Mobile'):loc('header'));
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
  console.log(device,'page errors',JSON.stringify(errors.slice(0,8)));
  if(errors.length) process.exitCode=1;
  await ctx.close();
};
try {
  const run = await Promise.allSettled(Object.entries(sizes).map(args=>test(...args)));
  for(const result of run) if(result.status==='rejected') {console.error(result.reason); process.exitCode=1;}
} finally {await browser.close()}
