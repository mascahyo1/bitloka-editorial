// Informasi syarat khusus situs publik. Tidak menetapkan kontrak berlangganan.
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Intro } from './intro';

@Component({selector:'bl-syarat', imports:[Intro, RouterLink], template:`
  <bl-intro kicker="Informasi situs" first="Syarat dan" accent="ketentuan." lead="Ketentuan ini menjelaskan penggunaan situs informasi BitLoka. Perjanjian layanan WAnterprise akan tersedia secara terpisah."/>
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
        </section>
      }
      <a class="btn" routerLink="/hubungi-kami">Hubungi BitLoka <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </article>
  </div>`})
export class Syarat {
  readonly sections = [
      {
          "id": "cakupan",
          "title": "Ruang lingkup",
          "text": "Di sini Anda dapat membaca informasi tentang BitLoka, mengenal produk, dan mencoba contoh percakapan. Situs ini tidak membuka akun WAnterprise atau menerima transaksi."
      },
      {
          "id": "simulasi",
          "title": "Contoh percakapan",
          "text": "Nama pelanggan, petugas, dan isi percakapan pada halaman Produk bersifat fiktif. Memilih kategori hanya mengubah contoh yang tampil di perangkat Anda. Tidak ada pesan yang dikirim ke WhatsApp."
      },
      {
          "id": "produk",
          "title": "Informasi produk",
          "text": "Deskripsi produk membantu Anda memahami cara kerja WAnterprise. Rincian paket, biaya, masa aktif, dan kewajiban pelanggan perlu mengacu pada ketentuan produk yang diberikan saat berlangganan."
      },
      {
          "id": "penggunaan",
          "title": "Penggunaan situs",
          "text": "Gunakan situs dengan cara yang tidak mengganggu akses orang lain. Foto yang ditampilkan merupakan ilustrasi buatan AI. Orang dalam ilustrasi tidak memberikan testimoni atau mewakili pelanggan tertentu."
      }
  ];
}
