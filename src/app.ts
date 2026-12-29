// Rute, navigasi, tema, dan pemulihan posisi baca situs BitLoka.
import { Component, DOCUMENT, inject, Injectable, signal, ApplicationConfig, provideZonelessChangeDetection, afterNextRender, HostListener } from '@angular/core';
import { LocationStrategy, PathLocationStrategy, ViewportScroller } from '@angular/common';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet, provideRouter, Routes, withInMemoryScrolling } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Seo } from './seo';
import site from './site.json';
import { Beranda } from './beranda';
import { Produk } from './produk';
import { Tentang } from './tentang';
import { Hubungi } from './hubungi';
import { Syarat } from './syarat';
import { Privasi } from './privasi';
import { Refund } from './refund';

const components = { '':Beranda, 'produk':Produk, 'tentang-kami':Tentang, 'hubungi-kami':Hubungi,
  'syarat-ketentuan':Syarat, 'kebijakan-privasi':Privasi, 'kebijakan-refund':Refund };
const routes: Routes = site.pages.map(page => ({
  path: page.path, pathMatch: 'full', component: components[page.path as keyof typeof components], data:{page}
}));
routes.push({path:'**',redirectTo:''});

// GitHub Pages menyajikan direktori dengan garis miring di akhir URL.
@Injectable()
class StaticPath extends PathLocationStrategy {
  override prepareExternalUrl(internal: string) {
    const url = super.prepareExternalUrl(internal);
    return url.replace(/^([^?#]*?)(?:\/)?([?#].*|$)$/, '$1/$2');
  }
}

export const config: ApplicationConfig = { providers:[
  provideZonelessChangeDetection(),
  provideRouter(routes, withInMemoryScrolling({scrollPositionRestoration:'enabled',anchorScrolling:'enabled'})),
  {provide:LocationStrategy,useClass:StaticPath},
  provideClientHydration(withEventReplay())
] };

@Component({ selector:'bl-root', imports:[RouterOutlet, RouterLink, RouterLinkActive], templateUrl:'./app.html' })
export class App {
  readonly pages = site.pages;
  readonly current = signal(site.pages[0]);
  readonly menu = signal(false);
  readonly dark = signal(false);
  readonly year = new Date().getFullYear();
  private readonly doc = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly seo = inject(Seo);
  private readonly key = 'bitloka-editorial-mode';
  constructor() {
    // Angular menghitung posisi fragmen sendiri. Sisakan ruang untuk header yang melekat.
    inject(ViewportScroller).setOffset(() => [0, (this.doc.querySelector('header.site-head')?.getBoundingClientRect().height ?? 0) + 20]);
    this.router.events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (!(event instanceof NavigationEnd)) return;
      const page = this.router.routerState.snapshot.root.firstChild?.data['page'] ?? site.pages[0];
      this.menu.set(false);
      this.current.set(page);
      this.seo.show(page);
      if (event.id > 1 && !event.urlAfterRedirects.includes('#')) {
        this.doc.getElementById('isi')?.focus({preventScroll:true});
      }
    });
    afterNextRender(() => {
      this.dark.set(this.doc.documentElement.dataset['mode'] === 'dark');
      const old = this.doc.location.hash.slice(1);
      const paths: Record<string,string> = {produk:'produk',tentang:'tentang-kami',kontak:'hubungi-kami'};
      if (this.current().path === '' && Object.hasOwn(paths,old)) void this.router.navigateByUrl('/'+paths[old],{replaceUrl:true});
    });
  }
  theme() {
    const dark = !this.dark();
    this.dark.set(dark);
    const mode = dark ? 'dark' : 'light';
    this.doc.documentElement.dataset['mode'] = mode;
    this.doc.querySelector('meta[name=theme-color]')?.setAttribute('content',dark ? '#011724':'#faf7ee');
    try { localStorage.setItem(this.key, mode); } catch {}
  }
  @HostListener('document:keydown.escape') close() {
    if (this.menu()) {this.menu.set(false);this.doc.getElementById('menu')?.focus();}
  }
  @HostListener('document:click',['$event']) outside(event: MouseEvent) {
    if (!(event.target as Element).closest('#menu')) this.menu.set(false);
  }
  @HostListener('window:resize') resize() {
    if (this.doc.documentElement.clientWidth > 730) this.menu.set(false);
  }
  top() {
    this.doc.defaultView?.scrollTo({top:0});
    this.doc.getElementById('isi')?.focus({preventScroll:true});
  }
}
