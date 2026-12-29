// Kontak contoh tetap berupa teks sampai pemilik mengisi saluran resmi di site.json.
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Intro } from './intro';
import site from './site.json';

const c = site.contacts;
const number = (value:string) => /^\+[1-9]\d{7,14}$/.test(value.replace(/[ ()-]/g,'')) ? value.replace(/\D/g,'') : '';
const phone = number(c.telepon);
const wa = number(c.whatsapp);
const email = /^[^@\s?]+@[^@\s?]+\.[^@\s?]+$/.test(c.email);

@Component({selector:'bl-hubungi',imports:[Intro,RouterLink],template:`
  <bl-intro kicker="Hubungi kami" first="Mari" accent="bicara." lead="Mau menanyakan WAnterprise atau berbagi kendala yang sering terjadi di tempat kerja? Ceritakan apa yang ingin tim Anda permudah."/>
  <section class="shell section split">
    <div><p class="eyebrow">Kontak BitLoka</p><h2>Jalur <em>kontak.</em></h2>
      @if (hasPlaceholder) {<p class="copy">Kontak bertanda “Contoh” belum aktif. Alamat dan nomor resmi akan kami tampilkan di sini setelah tersedia.</p>}
      <a class="textlink" routerLink="/" fragment="faq">Lihat pertanyaan umum <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </div>
    <div class="channels" data-testid="channels">
      @for(item of rows;track item.label){
        <div class="channel">
          <span class="symbol"><i [class]="item.icon" aria-hidden="true"></i></span>
          <div><small>{{item.label}}</small>@if(item.href){<a [href]="item.href">{{item.value}}</a>}@else{<span>{{item.example}}</span>}</div>
          @if(!item.href){<em>Contoh</em>}
        </div>
      }
    </div>
  </section>
  <aside class="shell note"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i><p>Untuk keamanan, jangan bagikan kata sandi, kode verifikasi, PIN, atau nomor kartu lengkap melalui pesan.</p></aside>`})
export class Hubungi {
  readonly rows = [
    {label:'Email', value:c.email, example:'halo@bitloka.example', icon:'fa-regular fa-envelope', href:email?'mailto:'+c.email:''},
    {label:'Telepon', value:c.telepon, example:'+62 21 XXXX XXXX', icon:'fa-solid fa-phone',href:phone?'tel:+'+phone:''},
    {label:'WhatsApp',value:c.whatsapp,example:'+62 8XX XXXX XXXX',icon:'fa-regular fa-message',href:wa?'https://wa.me/'+wa:''}
  ];
  readonly hasPlaceholder = this.rows.some(entry => !entry.href);
}
