// Uji hasil build di Chrome tanpa mengirim pesan, pembayaran, atau permintaan ke luar situs.
import {chromium} from 'playwright-core';
import {createServer} from 'node:http';
import {readFileSync,statSync,mkdirSync} from 'node:fs';
import {extname,resolve,sep} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import site from './src/site.json' with {type:'json'};
const base = new URL(site.url).pathname;
const root = resolve('dist/bitloka/browser');
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html; charset=utf-8','.png':'image/png','.jpeg':'image/jpeg','.jpg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2','.ico':'image/x-icon'};
const server = createServer((req,res)=>{
  try {
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(!path.startsWith(base)) throw Error();
    let file = resolve(root,path.slice(base.length));
    if(file!==root && !file.startsWith(root+sep))throw Error();
    if(statSync(file).isDirectory()) file=resolve(file,'index.html');
    res.setHeader('Content-Type',types[extname(file)]||'application/octet-stream');
    res.end(readFileSync(file));
  }catch{res.writeHead(404,{'Content-Type':'text/html'});res.end(readFileSync(root+'/404.html'))}
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const url='http://127.0.0.1:'+server.address().port+base;
let browser;
try {
  browser=await chromium.launch({channel:'chrome',headless:true});
  mkdirSync('reports',{recursive:true});
  const page=await browser.newPage();
  page.setDefaultTimeout(9000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
  page.on('response',res=>{if(res.status()>=400) errors.push(String(res.status())+' '+res.url())});
  const test=id=>page.getByTestId(id);
  const link=p=>p.path?p.path+'/':'';
  const examine=async(p)=>{
    await page.waitForURL(url+link(p));
    const photo=page.locator('img[data-testid="ilustrasi"][src="'+p.image+'"]');
    await photo.waitFor({state:'visible'});
    await page.waitForFunction(src=>{
      const img=document.querySelector('img[data-testid="ilustrasi"]');
      return img?.getAttribute('src')===src && img.complete && img.naturalWidth>0 &&
        img.naturalHeight>0 && img.currentSrc===new URL(src,document.baseURI).href;
    },p.image);
    await page.evaluate(async()=>{await document.fonts.ready});
    assert.equal(await photo.getAttribute('alt'),p.alt);
    assert.equal(await page.title(),p.title);
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),site.url+link(p));
    if (p.path) {
      await test('breadcrumb').waitFor({state:'visible'});
      assert.equal((await test('breadcrumb').locator('[aria-current]').textContent()).trim(),p.label);
      assert.equal(await test('breadcrumb').getByRole('link',{name:'Beranda'}).getAttribute('href'),base);
      // Sisi kiri dan kanan breadcrumb harus memakai kisi konten yang sama dengan hero.
      const crumbBounds=await test('breadcrumb').boundingBox();
      const introBounds=await test('page-intro').boundingBox();
      assert(crumbBounds && introBounds,'Breadcrumb dan intro harus terlihat');
      assert(Math.abs(crumbBounds.x-introBounds.x)<=1 && Math.abs(crumbBounds.width-introBounds.width)<=1,
        'Lebar/margin breadcrumb tidak sejajar: '+p.path+' '+page.viewportSize().width+'px');
    } else {
      assert.equal(await test('breadcrumb').count(),0,'Breadcrumb tidak boleh tampil di Beranda');
      const demoLayout=await test('handoff').evaluate(el=>{
        const title=el.querySelector('#demo-title').getBoundingClientRect();
        const accent=el.querySelector('#demo-title em').getBoundingClientRect();
        const panel=el.querySelector('#simulasi').getBoundingClientRect();
        return {inside:accent.right<=title.right+1,clear:title.right<=panel.left||title.bottom<=panel.top};
      });
      assert(demoLayout.inside && demoLayout.clear,'Judul bertabrakan dengan simulasi pada '+page.viewportSize().width+'px');
    }
    assert.equal(await page.locator('h1').count(),1);
    const excess=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
    assert(excess<=1,'Overflow '+excess+'px '+p.path+' '+page.viewportSize().width);
  };
  for(const p of site.pages) {
    const res=await page.goto(url+link(p),{waitUntil:'networkidle'});
    assert.equal(res.status(),200);
    await examine(p);
    if(!p.path){
      const main=await page.locator('script[src*="main-"]').first().getAttribute('src');
      const bytes=await (await page.request.get(new URL(main,url).href)).body();
      const digest=x=>createHash('sha256').update(x).digest('hex');
      assert.equal(digest(bytes),digest(readFileSync(root+'/'+main.split('/').pop())));
      console.log('PASS served bundle',digest(bytes));
    }
    for(const [width,height] of [[1536,1024],[1366,768],[768,1024],[390,844]]) {
      await page.setViewportSize({width,height});
      for (const mode of ['light','dark']){
        if(await page.locator('html').getAttribute('data-mode')!==mode) await test('theme').click();
        await page.locator('html[data-mode='+mode+']').waitFor({state:'attached'});
        await examine(p);
        await page.mouse.move(1,1);
        if (width===390||width===1536||(width===1366&&p.path==='produk')) await page.screenshot({animations:'disabled',path:'reports/'+(p.path||'beranda')+'-'+width+'-'+mode+'.jpg',quality:78});
        if (!p.path && (width===390 || width===1366)) {
          const demo = test('handoff');
          await demo.scrollIntoViewIfNeeded();
          await demo.screenshot({animations:'disabled',path:'reports/simulasi-'+width+'-'+mode+'.jpg',quality:85});
          await page.evaluate(()=>window.scrollTo(0,0));
        }
      }
    }
    console.log('PASS direct URL, phone, tablet, laptop, desktop, both themes',link(p)||'home');
  }
  await test('menu').click();
  await test('nav-beranda').waitFor({state:'visible'});
  await page.keyboard.press('Escape');
  await test('nav-beranda').waitFor({state:'hidden'});
  assert.equal(await test('menu').getAttribute('aria-expanded'),'false');
  await test('menu').click();
  await test('nav-beranda').click();
  await test('lihat-produk').waitFor();
  await examine(site.pages[0]);
  // Latihan tiga tindakan harus tetap lokal di Beranda, juga setelah ganti tema.
  await test('coba-simulasi').click();
  await page.waitForURL(url+'#simulasi');
  await test('handoff').waitFor({state:'visible'});
  const checkAnchor=async()=>{
    await page.waitForFunction(()=>{
      const panel=document.getElementById('simulasi')?.getBoundingClientRect();
      const header=document.querySelector('header.site-head')?.getBoundingClientRect();
      return panel && header && panel.top >= header.bottom && panel.top <= header.bottom+42;
    });
  };
  await checkAnchor();
  const advance = test('advance');
  const thread = test('thread');
  const confirmTurn = async (action,expected) => {
    await page.getByRole('button',{name:action,exact:true}).waitFor({state:'visible'});
    assert.equal((await advance.innerText()).trim(),action);
    assert((await thread.innerText()).includes(expected),'Isi chat: '+expected);
    assert.equal(await test('breadcrumb').count(),0);
    assert.equal(page.url(),url+'#simulasi');
  };
  await confirmTurn('Balas sebagai Dina','dua kotak brownies');
  await advance.click();
  await confirmTurn('Alihkan ke Bayu','sebelum jam empat');
  await test('theme').click();
  await confirmTurn('Alihkan ke Bayu','sebelum jam empat');
  await advance.click();
  await confirmTurn('Kirim kabar sebagai Bayu','Bayu · Pengiriman');
  await advance.click();
  await confirmTurn('Ulangi simulasi','Terkirim');
  await advance.click();
  await confirmTurn('Balas sebagai Dina','dua kotak brownies');
  await page.setViewportSize({width:1366,height:768});
  await test('step-2').click();
  await confirmTurn('Kirim kabar sebagai Bayu','Bayu · Pengiriman');
  await test('step-0').click();
  await confirmTurn('Balas sebagai Dina','dua kotak brownies');
  await test('nav-beranda').click();
  await page.waitForURL(url);
  await test('pesan-sari').click();
  await page.waitForURL(url+'#simulasi');
  await checkAnchor();
  await page.setViewportSize({width:390,height:844});
  console.log('PASS demo pesanan, pergantian petugas, reset, dan navigasi tahap');
  await page.locator('summary').first().click();
  await page.locator('details[open]').waitFor({state:'visible'});
  assert.equal(await page.locator('details[open]').count(),1);
  await test('lihat-produk').click();
  await test('demo').waitFor();
  await examine(site.pages[1]);
  await test('demo-1').click();
  await test('demo').getByText('Ditangani oleh Bayu',{exact:true}).waitFor();
  assert.equal(await test('demo-1').getAttribute('aria-pressed'),'true');
  assert((await test('demo').innerText()).includes('Bayu'));
  await test('demo-2').click();
  await test('demo').getByText('Ditangani oleh Sari',{exact:true}).waitFor();
  assert.equal(await test('demo-2').getAttribute('aria-pressed'),'true');
  assert((await test('demo').innerText()).includes('Sari'));
  await test('footer-kebijakan-privasi').click();
  await test('toc-1').click();
  await page.waitForURL('**/kebijakan-privasi/#hosting');
  await test('footer-hubungi-kami').click();
  await test('channels').waitFor();
  await examine(site.pages[3]);
  assert.equal(await page.evaluate(()=>performance.getEntriesByType('navigation').length),1);
  assert.deepEqual(errors,[]);
  console.log('PASS navigation, FAQ, tabs, breadcrumb, TOC and contact');
} catch (error) {
  const failed=browser?.contexts()[0]?.pages()[0];
  if (failed) {
    console.error('Uji berhenti di',failed.url());
    console.error('Gambar dan pesan di layar',await failed.locator('main').evaluate(main=>[main.querySelector('img')?.currentSrc,main.querySelector('.sample-foot')?.textContent]));
    await failed.screenshot({path:'reports/failure.jpg',animations:'disabled'});
  }
  throw error;
} finally {await browser?.close();server.close()}
