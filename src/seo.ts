// Metadata halaman yang sama saat prerender dan navigasi Angular.
import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import site from './site.json';
export type Page = typeof site.pages[number];

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly doc = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  show(page: Page) {
    const home = site.url;
    const url = home + (page.path ? page.path + '/' : '');
    const photo = home + 'share-' + (page.path || 'beranda') + '.jpg';
    this.title.setTitle(page.title);
    for (const [name, content] of Object.entries({
      description: page.description, robots: 'index,follow,max-image-preview:large',
      'twitter:card': 'summary_large_image', 'twitter:title': page.title,
      'twitter:description': page.description, 'twitter:image': photo, 'twitter:image:alt': page.alt,
    })) this.meta.updateTag({name, content}, 'name="' + name + '"');
    for (const [property, content] of Object.entries({
      'og:site_name':'BitLoka', 'og:type':'website', 'og:locale':'id_ID', 'og:url':url,
      'og:title':page.title, 'og:description':page.description, 'og:image':photo,
      'og:image:width':'1200', 'og:image:height':'630','og:image:alt':page.alt,
    })) this.meta.updateTag({property, content}, 'property="' + property + '"');
    const head = this.doc.head;
    const canonical = head.querySelector<HTMLLinkElement>('link[rel=canonical]') ?? this.doc.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = url;
    if (!canonical.parentNode) head.appendChild(canonical);
    const org = home + '#organisasi';
    const website = home + '#situs';
    const crumbs = url + '#breadcrumb';
    // Beranda adalah akar, tanpa jejak induk fiktif.
    const graph: object[] = [
      {'@type':'Organization', '@id':org, name:'BitLoka', url:home, logo:home+'apple-touch-icon.png'},
      {'@type':'WebSite', '@id':website, name:'BitLoka', url:home, inLanguage:'id-ID', publisher:{'@id':org}},
      {'@type':page.type, '@id':url+'#halaman', url, name:page.title, description:page.description,
        inLanguage:'id-ID', isPartOf:{'@id':website}, primaryImageOfPage:{'@type':'ImageObject', url:photo, caption:page.alt},
        ...(page.path ? {breadcrumb:{'@id':crumbs}} : {})},
    ];
    if (page.path) graph.push({'@type':'BreadcrumbList','@id':crumbs,itemListElement:[
      {'@type':'ListItem',position:1,name:'Beranda',item:home},
      {'@type':'ListItem',position:2,name:page.label,item:url},
    ]});
    if (page.path === 'produk') graph.push({'@type':'SoftwareApplication', name:'WAnterprise',
      url, applicationCategory:'BusinessApplication', operatingSystem:'Web',
      description:'Kotak masuk WhatsApp bersama untuk tim dan beberapa perusahaan.',provider:{'@id':org}});
    const script = head.querySelector<HTMLScriptElement>('script#schema') ?? this.doc.createElement('script');
    script.id = 'schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({'@context':'https://schema.org','@graph':graph}).replace(/</g,'\\u003c');
    if (!script.parentNode) head.appendChild(script);
  }
}
