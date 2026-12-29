// Sampul editorial di enam halaman turunan. Metadata gambar berasal dari rute.
import { Component, inject, input } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import type { Page } from './seo';

@Component({
  selector:'bl-intro',
  template: `
    <section class="shell intro" data-testid="page-intro">
      <div class="lede">
        <p class="eyebrow">{{kicker()}}</p>
        <h1>{{first()}} <em>{{accent()}}</em></h1>
        <p class="copy">{{lead()}}</p>
        <ng-content/>
      </div>
      <figure class="photo">
        <img [src]="page.image" [alt]="page.alt" width="1024" height="504" fetchpriority="high" data-testid="ilustrasi">
        <svg viewBox="0 0 100 100" class="spark" aria-hidden="true">
          <path d="M50 1 58 27 79 9 74 35 99 33 79 51 99 68 72 66 78 93 57 74 48 99 40 73 19 90 25 64 1 67 20 49 1 31 27 34 21 8 42 26Z" stroke="#001b27" stroke-width="2" fill="#d5ff00" stroke-linejoin="round"/>
          <path d="M36 51q13 18 28 0 M42 40v2M58 40v2" stroke="#001b27" stroke-width="4" stroke-linecap="round" fill="none"/>
        </svg>
      </figure>
    </section>`
})
export class Intro {
  readonly page: Page = inject(ActivatedRoute).snapshot.data['page'];
  readonly kicker = input.required<string>();
  readonly first = input.required<string>();
  readonly accent = input.required<string>();
  readonly lead = input.required<string>();
}

@Component({
  selector:'bl-invite',imports:[RouterLink],
  template:`<aside class="shell invite">
      <h2>{{text()}}</h2>
      <a class="btn" routerLink="/hubungi-kami">Hubungi kami <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </aside>`
})
export class Invite {readonly text = input('Ada yang ingin ditanyakan?');}
