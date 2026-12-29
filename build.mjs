// Bangun tujuh halaman statis. Satu URL dasar mengatur tautan, sitemap, dan gambar sosial.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import site from './src/site.json' with {type:'json'};

const base = new URL(site.url);
if (base.protocol!=='https:' || !site.url.endsWith('/') || base.search || base.hash) throw Error('Periksa src/site.json');
execFileSync(process.execPath,['node_modules/@angular/cli/bin/ng.js','build','--configuration','production','--base-href',base.pathname],{stdio:'inherit'});
const dir='dist/bitloka/browser/';
const urls = [];
for (const page of site.pages) {
  const path = page.path ? page.path+'/' : '';
  const file = dir+path+'index.html';
  if (!existsSync(file)) throw Error('Prerender tidak ditemukan '+file);
  const html=readFileSync(file,'utf8');
  if (!html.includes('data-testid="ilustrasi"')) throw Error('Prerender kosong '+file);
  urls.push(site.url+path);
  await sharp('public/'+page.image)
    .resize(1200,630,{fit: page.path ? 'cover' : 'contain',background:'#faf7ee'})
    .flatten({background:'#faf7ee'}).jpeg({quality:86,mozjpeg:true}).toFile(dir+'share-'+(page.path||'beranda')+'.jpg');
}
writeFileSync(dir+'sitemap.xml',[
  '<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(url=>'  <url><loc>'+url+'</loc></url>'),'</urlset>',''
].join('\n'));
writeFileSync(dir+'robots.txt','User-agent: *\nAllow: /\nSitemap: '+site.url+'sitemap.xml\n');
writeFileSync(dir+'.nojekyll','');
writeFileSync(dir+'404.html',`<!doctype html><html lang="id"><head><meta charset="utf-8">
<meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Halaman tidak ditemukan | BitLoka</title><style>
body{background:#faf7ee;color:#001b27;font:1.2rem system-ui;margin:12vh 7%}b{background:#d5ff00;padding:.25em}h1{line-height:1.08;font-size:clamp(2rem,7vw,7rem);max-width:15ch;letter-spacing:-.065em}a{color:#1746c8}
</style></head><body><b>BitLoka / 404</b><h1>Halaman tidak ditemukan.</h1><a href="${base.pathname}">Kembali ke beranda</a></body></html>`);
console.log('Prerender selesai',urls);
