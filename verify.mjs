// Periksa HTML yang diterima bot tanpa menjalankan JavaScript.
import { readFileSync, statSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import site from './src/site.json' with {type:'json'};
const dir='dist/bitloka/browser/';
const read=p=>readFileSync(dir+p,'utf8');
const sitemap=read('sitemap.xml');
const unique=new Set();
assert.equal(site.pages.length,7);
assert.equal((sitemap.match(/<loc>/g)||[]).length,7);
assert(read('robots.txt').includes(site.url+'sitemap.xml'));
assert(read('404.html').includes('noindex'));
for(const p of site.pages) {
  const route=p.path?p.path+'/':'';
  const html=read(route+'index.html');
  const url=site.url+route;
  assert(sitemap.includes('<loc>'+url+'</loc>'));
  assert(html.includes('<title>'+p.title+'</title>'),url+' title');
  assert.equal((html.match(/<h1\b/gi)||[]).length,1,url);
  assert.equal((html.match(/data-testid="breadcrumb"/g)||[]).length,p.path?1:0,url+' breadcrumb');
  assert.equal((html.match(/data-testid="handoff"/g)||[]).length,p.path?0:1,url+' simulasi');
  if(!p.path) {
    assert.equal((html.match(/\sid="simulasi"/g)||[]).length,1,'Target demo harus unik di Beranda');
    assert(html.includes('Balas sebagai Dina'),'Simulasi Beranda harus tersedia pada prerender');
    assert(html.includes('data-testid="coba-simulasi"'));
    assert(html.includes('data-testid="pesan-sari"'));
  }
  assert.equal((html.match(/rel="canonical"/g)||[]).length,1);
  const tags=html.match(/<(?:meta|link) [^>]+>/g) || [];
  for (const [selector,value] of [['rel="canonical"',url],['name="description"',p.description],['property="og:url"',url],['property="og:title"',p.title],['name="twitter:card"','summary_large_image']]) {
    const matches=tags.filter(tag=>tag.includes(selector));
    assert.equal(matches.length,1,selector);
    assert(matches[0].includes(value),matches[0]+' expected '+value);
  }
  const schema=JSON.parse(html.match(/<script[^>]*id="schema"[^>]*>([^<]+)<\/script>/)?.[1]||'{}')['@graph'];
  assert(schema.some(node=>node.url===url && node.name===p.title));
  if(p.path) assert.equal(schema.find(node=>node['@type']==='BreadcrumbList').itemListElement[1].item,url);
  else assert(!schema.some(node=>node['@type']==='BreadcrumbList'),url+' schema breadcrumb');
  assert(statSync(dir+p.image).size>10000);
  assert(statSync(dir+'share-'+(p.path||'beranda')+'.jpg').size>1000);
  assert(!html.includes('cdn.tailwindcss.com'));
  for(const val of [url,p.image,p.title,p.description]) {assert(!unique.has(val));unique.add(val)}
  console.log('PASS SEO',url, Buffer.byteLength(html),'bytes');
}
for (const m of read('index.html').matchAll(/<script[^>]*src="([^"]+.js)"/g)) {
  console.log(m[1],createHash('sha256').update(readFileSync(dir+m[1].split('/').pop())).digest('hex'));
}
