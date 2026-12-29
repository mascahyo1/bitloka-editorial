// Informasi refund khusus situs publik. Tidak menetapkan kontrak berlangganan.
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Intro } from './intro';

@Component({selector:'bl-refund', imports:[Intro, RouterLink], template:`
  <bl-intro kicker="Informasi situs" first="Kebijakan" accent="refund." lead="Situs BitLoka ini tidak menerima pembayaran. Ketentuan pengembalian dana untuk langganan WAnterprise belum ditetapkan."/>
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
export class Refund {
  readonly sections = [
      {
          "id": "transaksi",
          "title": "Pembayaran di situs ini",
          "text": "Membuka halaman, membaca informasi produk, atau mencoba simulasi tidak menimbulkan tagihan. Situs ini tidak meminta data kartu atau rekening dan tidak menyediakan formulir pembayaran."
      },
      {
          "id": "langganan",
          "title": "Langganan WAnterprise",
          "text": "Kriteria transaksi yang memenuhi syarat, jangka waktu pengajuan, metode pengembalian, dan lama proses belum diumumkan. Periksa ketentuan yang disertakan dengan transaksi sebelum melakukan pembayaran."
      },
      {
          "id": "periksa",
          "title": "Jika menemukan tagihan",
          "text": "Periksa nama penjual, tanggal, jumlah, dan referensi pada bukti pembayaran. Untuk tagihan yang tidak Anda kenali, hubungi penyedia pembayaran lewat saluran resminya."
      },
      {
          "id": "keamanan",
          "title": "Jaga bukti pembayaran",
          "text": "Simpan bukti transaksi dan tutupi data sensitif sebelum mengirim salinan. Jangan bagikan PIN, kata sandi, nomor kartu lengkap, atau kode verifikasi untuk meminta pengembalian dana."
      }
  ];
}
