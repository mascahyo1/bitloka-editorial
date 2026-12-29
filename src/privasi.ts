// Informasi privasi khusus situs publik. Tidak menetapkan kontrak berlangganan.
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Intro } from './intro';

@Component({selector:'bl-privasi', imports:[Intro, RouterLink], template:`
  <bl-intro kicker="Informasi situs" first="Kebijakan" accent="privasi." lead="Halaman ini menjelaskan data yang digunakan ketika Anda menjelajahi situs BitLoka. Cakupannya terbatas pada situs informasi ini."/>
  <div class="shell section reading">
    <aside>
      <p class="eyebrow">Di halaman ini</p>
      <nav aria-label="Daftar isi">
        @for (part of sections; track part.id; let i=$index) {
          <a [routerLink]="[]" [fragment]="part.id" [attr.data-testid]="'toc-'+i"><span>0{{i+1}}</span>{{part.title}}</a>
        }
      </nav>
    </aside>
    <article>
      <p class="status"><i class="fa-regular fa-file-lines" aria-hidden="true"></i>Draf untuk ditinjau</p>
      @for (part of sections; track part.id) {
        <section [id]="part.id" tabindex="-1"><h2>{{part.title}}</h2><p class="copy">{{part.text}}</p>
          @if(part.id==='kontrol'){<a class="textlink" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">Pernyataan privasi GitHub <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>}
        </section>
      }
      <a class="btn" routerLink="/hubungi-kami">Hubungi BitLoka <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </article>
  </div>`})
export class Privasi {
  readonly sections = [
      {
          "id": "preferensi",
          "title": "Preferensi di perangkat",
          "text": "Saat Anda mengganti tema, situs menyimpan pilihan terang atau gelap dalam penyimpanan lokal peramban dengan nama bitloka-editorial-mode. Pilihan ini bertahan hingga Anda menggantinya atau menghapus data situs."
      },
      {
          "id": "hosting",
          "title": "Akses dan penyedia hosting",
          "text": "Situs ini disajikan oleh GitHub Pages. Saat peramban meminta halaman, penyedia hosting menerima permintaan jaringan beserta alamat IP dan dapat mencatat informasi teknis untuk keamanan. Gambar, huruf, dan ikon dimuat dari alamat situs ini."
      },
      {
          "id": "pesan",
          "title": "Simulasi dan kontak",
          "text": "Simulasi produk berjalan di perangkat Anda menggunakan contoh tetap. Situs ini tidak meminta daftar kontak atau akses ke WhatsApp. Jika Anda menghubungi kami melalui saluran lain, penyedia saluran itu juga dapat memproses pesan Anda."
      },
      {
          "id": "kontrol",
          "title": "Pilihan Anda",
          "text": "Anda dapat menghapus pilihan tema melalui pengaturan data situs di peramban. Menghapus data situs dapat mengatur ulang preferensi lain pada domain yang sama. Untuk informasi pemrosesan data oleh GitHub, baca pernyataan privasinya."
      }
  ];
}
