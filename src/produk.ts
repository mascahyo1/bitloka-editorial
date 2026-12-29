// Contoh lokal WAnterprise. Semua nama dan isi percakapan bersifat fiktif.
import { Component, signal, computed } from '@angular/core';
import { Intro, Invite } from './intro';
import site from './site.json';

@Component({selector:'bl-produk', imports:[Intro, Invite], templateUrl:'./produk.html'})
export class Produk {
  readonly productUrl = /^https:\/\/[^/\s]+/i.test(site.contacts.wanterprise) ? site.contacts.wanterprise : '';
  readonly samples = [
    {team:'Penjualan', name:'Ayu', question:'Kalau pesan 30 kotak untuk Jumat, masih bisa?', agent:'Dina', reply:'Bisa, Kak Ayu. Mau diantar jam berapa?'},
    {team:'Pengiriman', name:'Raka', question:'Pesanan saya sudah dikirim, Kak?', agent:'Bayu', reply:'Sudah, Kak Raka. Kurirnya sedang menuju ke sana.'},
    {team:'Dukungan', name:'Nisa', question:'Saya mau mengubah alamat untuk pesanan besok.', agent:'Sari', reply:'Boleh, Kak Nisa. Kirim alamat barunya di sini, ya.'}
  ];
  readonly active = signal(0);
  readonly chat = computed(() => this.samples[this.active()]);
}
